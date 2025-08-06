import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import Task from '../../models/Task'
import * as enums from '../../utils/enums/Task'

type TaskState = {
  itens: Task[]
}

const initialState: TaskState = {
  itens: [
    {
      id: 1,
      description: 'Study JavaScript',
      priority: enums.Priority.NORMAL,
      status: enums.Status.FINISHED,
      title: 'Study JavaScript'
    },
    {
      id: 2,
      description: 'Study TypeScript',
      priority: enums.Priority.NORMAL,
      status: enums.Status.PENDING,
      title: 'Study TypeScript'
    },
    {
      id: 3,
      description: 'Study CSS',
      priority: enums.Priority.IMPORTANT,
      status: enums.Status.PENDING,
      title: 'Study CSS'
    }
  ]
}

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    remove: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter((task) => task.id !== action.payload)
    },
    edit: (state, action: PayloadAction<Task>) => {
      const taskIndex = state.itens.findIndex((t) => t.id === action.payload.id)

      if (taskIndex >= 0) {
        state.itens[taskIndex] = action.payload
      }
    },
    cadastre: (state, action: PayloadAction<Omit<Task, 'id'>>) => {
      const TaskExists = state.itens.find(
        (task) =>
          task.title.toLowerCase() === action.payload.title.toLowerCase()
      )

      if (TaskExists) {
        alert('Task already exists')
      } else {
        const lastTask = state.itens[state.itens.length - 1]

        const newTask = {
          ...action.payload,
          id: lastTask ? lastTask.id + 1 : 1
        }
        state.itens.push(newTask)
      }
    },
    switchStatus: (
      state,
      action: PayloadAction<{ id: number; finished: boolean }>
    ) => {
      const taskIndex = state.itens.findIndex((t) => t.id === action.payload.id)

      if (taskIndex >= 0) {
        state.itens[taskIndex].status = action.payload.finished
          ? enums.Status.FINISHED
          : enums.Status.PENDING
      }
    }
  }
})

export default taskSlice.reducer
export const { remove, edit, cadastre, switchStatus } = taskSlice.actions
