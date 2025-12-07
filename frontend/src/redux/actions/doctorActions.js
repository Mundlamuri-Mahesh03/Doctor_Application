import { createAsyncThunk } from "@reduxjs/toolkit";
import API from '../../../Api/Api';
export const getAllDoctors = createAsyncThunk(
    'doctor/getAllDoctors',
    async(_,thunkApi)=>{
        try{
           const res = await API.get("/doctor/get-all")
           return res.data
        }catch(error){
            const message = error?.response?.data?.message || error.message || "get all doc error";
            return thunkApi.rejectWithValue(message)
        }
    }
)


export const getDoctorDetails = createAsyncThunk(
    'doctor/getDoctorDetails',
    async(id,thunkApi)=>{
        try{
         const res = await API.get(`/doctor/get-details/${id}`)
         return res.data
        }catch(error){
              const message = error?.response?.message || error?.message || "Error in Doctor Details";
              return thunkApi.rejectWithValue(message)
        }
    }
)

export const addDoctor = createAsyncThunk(
    'doctor/AddDoctor',
    
    async(formData,thunkApi)=>{
        try{
         const res = await API.post(`/doctor/add`,formData,{
            headers:{
                'Content-Type':'multipart/form-data'
         }
         })
         return res.data
        }catch(error){
              const message = error?.response?.message || error?.message || "Error in Doctor Details";
              return thunkApi.rejectWithValue(message)
        }
    }
)


export const updateDoctor = createAsyncThunk(
    "doctor/updateDoctor",
    async ({id,formData})=>{
        try{
            const res = await API.patch(`/doctor/update/${id}`,formData,{
                headers:{
                    "Content-Type":"multipart/form-data",
                }
            });
            return res.data;
        }catch(error){
            const message = error?.data?.message || error.message || "Update new doc error";
            return thunkApi.rejectWithValue(message)
        }
    }
)


export const deleteDoctor = createAsyncThunk(
    'doctor/deleteDoctor',
    async(id,thunkApi)=>{
        try{
            const res = await API.delete(`/doctor/delete/${id}`,{
                 headers:{
                    "Content-Type":"multipart/form-data",
                }
            })
          return res.data;
        }catch(error){
           const message = error?.data?.message || error.message || "delete doc error";
           return thunkApi.rejectWithValue(message)
        }
    }
)


//Update Status

export const updateStatus = createAsyncThunk(
  'doctor/updateStatus',
  async ({ id, availableStatus }, thunkApi) => {
    try {
      const res = await API.patch(`/doctor/update-status/${id}`, { availableStatus });
      return res.data;
    } catch (error) {
      const message = error?.response?.data?.message || error.message || "update doctor status error";
      return thunkApi.rejectWithValue(message);
    }
  }
);



