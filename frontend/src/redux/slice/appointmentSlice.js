import { createSlice } from "@reduxjs/toolkit";
import {
  getAllAppointments,
  getAllAppointmentsDetails,
  updateAppointmentStatus,
} from "../actions/appointmentActions";

const doctorSlice = createSlice({
  name: "appointments",
  initialState: {
    loading: false,
    success: false,
    appointments: null,
    appointment: null,
    token: null,
    error: null,
  },
  reducers: {
    reset: (state) => {
      state.error = null;
      state.success = false;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // get All Doctors
      .addCase(getAllAppointments.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllAppointments.fulfilled, (state, action) => {
        (state.loading = false),
          (state.success = true),
          (state.appointments = action.payload.appointments);
      })
      .addCase(getAllAppointments.rejected, (state, action) => {
        (state.loading = false), (state.error = action.payload);
      })
      // Get Doctor Details
      .addCase(getAllAppointmentsDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllAppointmentsDetails.fulfilled, (state, action) => {
        state.loading = false,
          state.success = true,
          state.appointment = action.payload.appointmentDetails;
      })
      .addCase(getAllAppointmentsDetails.rejected, (state, action) => {
        state.loading = false, 
        state.error = action.payload;
      })

      //update Appointment Status

      .addCase(updateAppointmentStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateAppointmentStatus.fulfilled, (state, action) => {
        state.loading = false,
          state.success = true
          // state.appointment = action.payload.appointmentDetails;
      })
      .addCase(updateAppointmentStatus.rejected, (state, action) => {
        state.loading = false, 
        state.error = action.payload;
      });
  },
});

export const { reset } = doctorSlice.actions;
export default doctorSlice.reducer;
