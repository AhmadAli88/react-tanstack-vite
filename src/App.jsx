import { Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { LoaderPageWithoutBG } from './assets/genericComponents/Loader';
import QueryProvider from "./providers/QueryProvider";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { RouterConfig } from "./Navigation/RouterConfig";

function App() {
  return (
    <QueryProvider>
      <Suspense fallback={<LoaderPageWithoutBG />}>
        <BrowserRouter>
          <RouterConfig />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </BrowserRouter>
      </Suspense>
    </QueryProvider>
  );
}

export default App;