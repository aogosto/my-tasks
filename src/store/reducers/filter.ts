import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import * as enums from '../../utils/enums/Task'

type FilterState = {
  term?: string
  criterion: 'priority' | 'status' | 'all'
  value?: enums.Priority | enums.Status
}

const initialState: FilterState = {
  term: '',
  criterion: 'all'
}

const filterSlice = createSlice({
  name: 'Filter',
  initialState,
  reducers: {
    switchTerm: (state, action: PayloadAction<string>) => {
      state.term = action.payload
    },
    switchFilter: (state, action: PayloadAction<FilterState>) => {
      state.criterion = action.payload.criterion
      state.value = action.payload.value
    }
  }
})

export default filterSlice.reducer
export const { switchTerm, switchFilter } = filterSlice.actions
