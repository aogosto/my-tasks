import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from './reducers/tasks'
import filterReducer from './reducers/filter'

const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    filter: filterReducer
  }
})

export default store
export type RootReducer = ReturnType<typeof store.getState>
