
import { BrowserRouter as Router } from 'react-router-dom';
import PageContent from './layout/PageContent';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { verifyUserAction } from './store/actions/clientActions';
import { fetchCategoriesAction } from "./store/actions/productActions";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(verifyUserAction());
    dispatch(fetchCategoriesAction());
  }, [dispatch]);

  return (
    
    <Router>
      <ToastContainer/>
      <PageContent />
    </Router>
    
  );
}

export default App;
