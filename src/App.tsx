// App.tsx
import { useEffect, useReducer } from "react";
import "./App.css";
import { CardList } from "./components/CardList/CardList";
import { Modal } from "./components/Modal/Modal";
import type { State, Action, Launch } from "./type/types";

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_LAUNCHES":
      return { ...state, launches: action.payload, loading: false };
    case "SET_SELECTED_LAUNCH":
      return { ...state, selectedLaunch: action.payload };
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, {
    launches: [],
    loading: false,
    selectedLaunch: null,
  });

  const fetchLaunches = async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const response = await fetch(
        "https://api.spacexdata.com/v3/launches?launch_year=2020"
      );
      const data: Launch[] = await response.json();
      dispatch({ type: "SET_LAUNCHES", payload: data });
    } catch {
      dispatch({ type: "SET_LOADING", payload: false });
      console.error("ОШИБКА");
    }
  };

  useEffect(() => {
    fetchLaunches();
  }, []);

  const onSeeMore = (launch: Launch) => {
    dispatch({ type: "SET_SELECTED_LAUNCH", payload: launch });
  };

  const closeModal = () => {
    dispatch({ type: "SET_SELECTED_LAUNCH", payload: null });
  };

  return (
    <>
      <h1>SpaceX Launches 2020</h1>
      {state.loading ? (
        <p>Loading...</p>
      ) : (
        <CardList launches={state.launches} onSeeMore={onSeeMore} />
      )}
      {state.selectedLaunch && (
        <Modal launch={state.selectedLaunch} onClose={closeModal} />
      )}
    </>
  );
}
