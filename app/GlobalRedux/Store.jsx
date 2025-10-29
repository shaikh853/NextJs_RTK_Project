"use client";
import { combineReducers, configureStore  } from "@reduxjs/toolkit";
import counterReducer from "./Features/Counter/counterSlice";
import languageReducer  from "./Features/Counter/counterSlice";


const rootReducer = combineReducers({
  counter: counterReducer,
  language: languageReducer,
},);

export const store = configureStore({
  reducer: rootReducer,

 });