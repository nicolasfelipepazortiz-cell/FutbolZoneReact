import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import api from "../services/api";

export interface Notificacion {
  id: number;
  mensaje: string;
  tipo: string;
}

interface NotificationState {
  notificaciones: Notificacion[];
  cargando: boolean;
  error: string | null;
}

const initialState: NotificationState = {
  notificaciones: [],
  cargando: false,
  error: null,
};

// Obtener información desde la API
export const obtenerNotificaciones = createAsyncThunk(
  "notificaciones/obtenerNotificaciones",

  async (_, { rejectWithValue }) => {
    try {
      const respuesta = await api.get("/api/canchas/");

      const canchas = respuesta.data.data;

      const notificaciones: Notificacion[] = [
        {
          id: Date.now(),
          mensaje: `Hay ${canchas.length} canchas disponibles en FutbolZone.`,
          tipo: "info",
        },
      ];

      return notificaciones;
    } catch (error) {
      console.error("Error obteniendo notificaciones:", error);

      return rejectWithValue(
        "No se pudieron cargar las notificaciones."
      );
    }
  }
);

const notificationSlice = createSlice({
  name: "notificaciones",

  initialState,

  reducers: {
    agregarNotificacion: (
      state,
      action: PayloadAction<Notificacion>
    ) => {
      state.notificaciones.push(action.payload);
    },

    limpiarNotificaciones: (state) => {
      state.notificaciones = [];
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(
        obtenerNotificaciones.pending,
        (state) => {
          state.cargando = true;
          state.error = null;
        }
      )

      .addCase(
        obtenerNotificaciones.fulfilled,
        (state, action) => {
          state.cargando = false;
          state.notificaciones = action.payload;
        }
      )

      .addCase(
        obtenerNotificaciones.rejected,
        (state, action) => {
          state.cargando = false;

          state.error =
            (action.payload as string) ||
            "Error al cargar las notificaciones.";
        }
      );
  },
});

export const {
  agregarNotificacion,
  limpiarNotificaciones,
} = notificationSlice.actions;

export default notificationSlice.reducer;