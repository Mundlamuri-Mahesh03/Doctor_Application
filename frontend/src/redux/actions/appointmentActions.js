import { createAsyncThunk } from "@reduxjs/toolkit";
import API from '../../../Api/Api'
export const getAllAppointments = createAsyncThunk(
    'appointments/getAllAppointments',
    async(__dirname,thunkApi)=>{
        try{
             const res = await API.get('/appointments/get-all');
             return res.data;
        }catch(error){
          const message = error?.response?.data?.message || error.message || "get all appointment error";
          return thunkApi.rejectWithValue(message);
        }
    }
)


export const  getAllAppointmentsDetails = createAsyncThunk(
    'appointment/getAppointmentDetails',
    async(id,thunkApi)=>{
        try{
          const res= await API.get(`appointments/get-details/${id}`)
          return res.data;
        }catch(error){
            const message = error?.response?.data?.message || error.message || "getAppointmentDetails Error";
            return thunkApi.rejectWithValue(message);
        }
    }
)

export const updateAppointmentStatus = createAsyncThunk(
  'appointment/updateAppointmentStatus',
  async ({ id, appointmentStatus }, thunkApi) => {
    try {
      const res = await API.patch(`/appointments/update-status/${id}`, {appointmentStatus} );
      return res.data;
    } catch (error) {
      const message = error?.response?.data?.message || error.message || "update doctor status error";
      return thunkApi.rejectWithValue(message);
    }
  }
);