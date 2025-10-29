import axiosInstance from "./axiosInstance";

export const getAllTasks = async () =>
  (await axiosInstance.get("/api/v1/tasks")).data.data;
export const getTaskById = async (taskId: number) =>
  (await axiosInstance.get(`/api/v1/tasks/${taskId}`)).data.data;
