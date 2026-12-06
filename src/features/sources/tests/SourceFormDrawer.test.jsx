// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { cleanup, waitFor } from '@testing-library/react'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import SourceManagementPage from '../views/pages/SourceManagementPage.jsx'
import i18n from '../../../i18n/config.js'
import SourceFormDrawer from '../views/components/SourceFormDrawer.jsx'
import { sourcesSlice } from '../models/sourcesSlice.js'

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function () {
    this.open = false
    this.dispatchEvent(new Event('close'))
  }
})

afterEach(async () => {
  cleanup()
  await i18n.changeLanguage('en')
  delete HTMLDialogElement.prototype.showModal
  delete HTMLDialogElement.prototype.close
})

const records = sourcesSlice.getInitialState().records

it('prefills a banned source and discards unsaved edits on cancel', () => {
  const source = records.find(({ policy }) => policy === 'banned')
  const onClose = vi.fn()
  const onSave = vi.fn()
  render(<SourceFormDrawer source={source} policy="trusted" records={records} onClose={onClose} onSave={onSave} />)
  const dialog = within(screen.getByRole('dialog'))
  const name = dialog.getByRole('textbox', { name: /source name/i })
  expect(name.value).toBe(source.name)
  expect(dialog.getByRole('radio', { name: /banned/i }).checked).toBe(true)
  fireEvent.change(name, { target: { value: 'Unsaved name' } })
  fireEvent.click(dialog.getByRole('button', { name: 'Cancel' }))
  expect(onClose).toHaveBeenCalledOnce()
  expect(onSave).not.toHaveBeenCalled()
  expect(source.name).not.toBe('Unsaved name')
})

it('associates the source name with its inline validation error and rejects submission', async () => {
  const onSave = vi.fn()
  render(<SourceFormDrawer policy="trusted" records={records} onClose={vi.fn()} onSave={onSave} />)
  const name = screen.getByRole('textbox', { name: /source name/i })
  fireEvent.submit(name.form)
  const errors = await screen.findAllByRole('alert')
  expect(errors.some((error) => error.id === name.getAttribute('aria-describedby'))).toBe(true)
  expect(name.getAttribute('aria-invalid')).toBe('true')
  expect(onSave).not.toHaveBeenCalled()
})
it('adds a source, moves its policy using the edit drawer, then removes that record', async () => {
  const store = configureStore({ reducer: { sources: sourcesSlice.reducer } })
  const t = i18n.getFixedT('en', 'sources')
  const name = 'Regional Press Office'
  render(
    <Provider store={store}>
      <SourceManagementPage />
    </Provider>,
  )
  const click = (key, scope = screen) => fireEvent.click(scope.getByRole('button', { name: t(key) }))
  const directory = () => store.getState().sources.records

  click('addNewSource')
  let dialog = within(screen.getByRole('dialog'))
  fireEvent.change(dialog.getByRole('textbox', { name: t('sourceName') }), { target: { value: name } })
  fireEvent.change(dialog.getByRole('textbox', { name: t('websiteDomain') }), {
    target: { value: 'https://regional-press.example' },
  })
  click('addSource', dialog)
  await waitFor(() => expect(directory().some((source) => source.name === name)).toBe(true))
  const saved = directory().find((source) => source.name === name)
  expect(saved.policy).toBe('trusted')

  fireEvent.click(screen.getByRole('button', { name: t('editRecord', { value1: name }) }))
  dialog = within(screen.getByRole('dialog'))
  fireEvent.click(dialog.getByRole('radio', { name: /banned/i }))
  click('saveChanges', dialog)
  await waitFor(() => expect(directory().find((source) => source.id === saved.id).policy).toBe('banned'))

  fireEvent.keyDown(screen.getByRole('tab', { selected: true }), { key: 'ArrowRight' })
  expect(screen.getByRole('tab', { selected: true }).value).toBe('banned')
  fireEvent.click(screen.getByRole('button', { name: t('removeRecord', { value1: name }) }))
  click('removeSource', within(screen.getByRole('dialog')))
  expect(directory()).toEqual(records)
})

it('searches Arabic source category labels without changing category IDs', async () => {
  const matching = { ...records[0], id: 'matching', category: 'wire', policy: 'trusted', name: 'Sample Wire' }
  const other = { ...matching, id: 'other', category: 'academic', name: 'Sample University' }
  const store = configureStore({
    reducer: { sources: sourcesSlice.reducer },
    preloadedState: { sources: { records: [matching, other] } },
  })
  await i18n.changeLanguage('ar')
  render(
    <Provider store={store}>
      <SourceManagementPage />
    </Provider>,
  )
  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: i18n.t('Wire Service', { ns: 'sources' }) },
  })
  expect(screen.getByText(matching.name)).toBeTruthy()
  expect(screen.queryByText(other.name)).toBeNull()
  expect(store.getState().sources.records).toEqual([matching, other])
})
