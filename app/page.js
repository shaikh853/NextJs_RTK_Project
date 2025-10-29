"use client";

import { useDispatch, useSelector } from "react-redux";
import { increment, decrement,incrementByAmount,decrementByAmount ,setLanguage } from "./GlobalRedux/Features/counter/counterSlice";
import { useTranslation } from "react-i18next";
import StatefulDemo from "./Tree";
import './globals.css';
import "primereact/resources/themes/lara-light-cyan/theme.css";


export default function Home() {
//useSelector gets the state from store
  const count = useSelector((state) => state.counter.value); // Access the counter state
//useDispatch updates the store with the state from a component, as defined by your logic inside the counterslice.js
  const dispatch = useDispatch();
  const currentLanguage = useSelector((state) => state.counter.language);
  const {t,i18n } = useTranslation();
  const changeLanguage = (lng) => {
    dispatch(setLanguage(lng));
    i18n.changeLanguage(lng);
  };

  return (
    <div>
          <h1>{t('welcome')}</h1>
      <p>{t('description')}</p>
      {currentLanguage === 'en' ? (
        <button onClick={() => changeLanguage('es')}>Español</button>
      ) : (
        <button onClick={() => changeLanguage('en')}>English</button>
      )}
      <h1>Counter: {count}</h1> {/* Display the counter state */}
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(incrementByAmount(4))}>increment By Amount</button>
      <button onClick={() => dispatch(decrementByAmount(4))}>decrement By Amount</button>
      <h1>
        heading
      </h1>
      <StatefulDemo />
    </div>
  );
}