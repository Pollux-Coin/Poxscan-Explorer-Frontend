import { configureStore } from "@reduxjs/toolkit";
import HomeReducer from "./slice/HomeSlice";
import { persistStore, persistReducer } from "redux-persist";
import storageSession from "redux-persist/lib/storage/session";

// Configuration for persisting walletReducer in session storage
const persistConfigSession = {
  key: "poxscan",
  storage: storageSession,
};

// Persist reducers with their respective configurations
const persistedWalletReducer = persistReducer(persistConfigSession, HomeReducer);

// Configure store with persisted reducers
const store = configureStore({
  reducer: {
    Home: persistedWalletReducer,
  },
});

const persistor = persistStore(store);

export { store, persistor };
