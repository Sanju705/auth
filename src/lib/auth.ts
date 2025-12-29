// import axios from 'axios';

// export interface LoginResponse {
//   token: string;
//   user: any;
// }

// export const login = async (email: string, password: string): Promise<LoginResponse> => {
//   const response = await axios.post('https://dummyjson.com/auth/login', {
//     email,
//     password,
//   });
//   return response.data;
// };

// import axios from 'axios';

// export const login = async (email: string, password: string) => {
//   const response = await axios.post('https://dummyjson.com/auth/login', { email, password });
//   return response.data;
// };
// import axios from 'axios';

// export const login = async (email: string, password: string) => {
//   const response = await axios.post('https://dummyjson.com/auth/login', { email, password });
//   return response.data;
// };

// import axios from 'axios';

// export const login = async (email: string, password: string) => {
//   const response = await axios.post('https://dummyjson.com/auth/login', { email, password });
//   return response.data;
// };

import axios from 'axios';

export const login = async (email: string, password: string) => {
  console.log('API CALL:', { email, password }); // DEBUG
  const response = await axios.post('https://dummyjson.com/auth/login', { 
    email, 
    password 
  });
  console.log('API RESPONSE:', response.data); // DEBUG
  return response.data;
};
