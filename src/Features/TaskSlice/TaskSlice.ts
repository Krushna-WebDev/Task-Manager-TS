import { createSlice } from "@reduxjs/toolkit";

interface taskInterface {
  name: string;
  description: string;
}

interface initInterface {
  task: taskInterface[];
}

const initialState: initInterface = {
  task: [],
};

const TaskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    add: (state, action) => {
      state.task.push(action.payload);
    },
    // delete:(state,action)=>{
    //     state.task = state.task.filter((item)=> {})
    // }
  },
});


export default TaskSlice.reducer;
export const {add } = TaskSlice.actions; 