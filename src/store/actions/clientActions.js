import { api } from "../../api/axiosInstance";
import { toast } from 'react-toastify';

export const SET_USER = 'SET_USER';
export const SET_ROLES = 'SET_ROLES';
export const SET_THEME = 'SET_THEME';
export const SET_LANGUAGE = 'SET_LANGUAGE';

export const setUser = (user) => ({ type: SET_USER, payload: user });
export const setRoles = (roles) => ({ type: SET_ROLES, payload: roles });
export const setTheme = (theme) => ({ type: SET_THEME, payload: theme });
export const setLanguage = (language) => ({ type: SET_LANGUAGE, payload: language });

const setAuthHeader = (token) => {
    if (token) {
        api.defaults.headers.common['Authorization'] = token;
    } else {
        delete api.defaults.headers.common['Authorization'];
    }
};

export const fetchRolesAction = () => async (dispatch, getState) => {
    const currentRoles = getState().client.roles;
    if (currentRoles.length > 0) return;

    try {
        const response = await api.get('/roles');
        dispatch(setRoles(response.data));
    } catch (error) {
        console.error('Roles fetch error in thunk:', error);
    }
};

export const loginUserAction = (credentials, history, rememberMe) => async (dispatch) => {
    try {
        const response = await api.post('/login', credentials);
        const userData = response.data;

        dispatch(setUser(userData));

        if (userData.token) {

            setAuthHeader(userData.token);


            if (rememberMe) {
                localStorage.setItem('token', userData.token);
            }
        }

        toast.success('Giriş başarılı! Yönlendiriliyorsunuz...', { autoClose: 2500 });

        if (history.length > 2) {
            history.goBack();
        } else {
            history.push('/');
        }
    } catch (error) {
        const errorMsg = error.response?.data?.message || 'Giriş başarısız oldu!';
        toast.error(`Hata: ${errorMsg}`, { autoClose: 3000 });
    }
};

export const verifyUserAction = () => async (dispatch) => {
    const token = localStorage.getItem('token');

    if (!token) return;


    setAuthHeader(token);

    try {

        const response = await api.get('/verify');
        const userData = response.data;


        dispatch(setUser(userData));


        if (userData.token) {
            localStorage.setItem('token', userData.token);
            setAuthHeader(userData.token);
        }
    } catch (error) {
        console.warn('Oturum doğrulanamadı veya token geçersiz.', error);


        localStorage.removeItem('token');
        setAuthHeader(null);
        dispatch(setUser({}));
    }
};