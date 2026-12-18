
import { BrowserRouter as Router } from 'react-router-dom';
import PageContent from './layout/PageContent';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { verifyUserAction } from './store/actions/clientActions';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(verifyUserAction());
  }, [dispatch]);

  return (
    <Provider store={store}>
    <Router>
      <ToastContainer/>
      <PageContent />
    </Router>
    </Provider>
  );
}

export default App;
