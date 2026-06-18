import { BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./layout/Navbar";
import AppRoutes from "./AppRoutes";
import Footer from "./layout/Footer";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "./redux/store";

const queryClient = new QueryClient();
function App() {
	return (
		<Provider store={store}>
			<PersistGate loading={null} persistor={persistor}>
				<QueryClientProvider client={queryClient}>
					<div className='bg-black min-h-screen relative'>
						<Router>
							<div className='px-0 lg:px-8 xl:px-28 2xl:px-52'>
								<Navbar />
								{/* Toast container */}
								<ToastContainer
									position='top-center'
									autoClose={3000}
									theme='dark'
									newestOnTop={true}
									pauseOnFocusLoss
									toastClassName='custom-toast'
								/>
								<AppRoutes />

								   {/* <div className="bg-gradient-to-b from-green-600 to-green-800">
   <div className="min-h-screen flex flex-col justify-center items-center">
     <img src="https://www.svgrepo.com/show/426192/cogs-settings.svg" alt="Logo" className="mb-8 h-40"/>
     <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-white mb-4">Site is under maintenance</h1>
      <p className="text-center text-black text-lg md:text-xl lg:text-2xl mb-8">We're working hard to improve the user experience. Stay tuned!</p>
    </div>
 </div> */}
							</div>
							<Footer />
						</Router>
					</div>
				</QueryClientProvider>
			</PersistGate>
		</Provider>
	);
}

export default App;
