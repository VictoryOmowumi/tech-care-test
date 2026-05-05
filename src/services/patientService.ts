import axios from 'axios';
import type { Patient } from '../types/patient';

const API_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const USERNAME = 'coalition';
const PASSWORD = 'skills-test';

const authHeader = `Basic ${btoa(`${USERNAME}:${PASSWORD}`)}`;

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    Authorization: authHeader,
  },
});

export const fetchPatients = async (): Promise<Patient[]> => {
  try {
    const response = await apiClient.get<Patient[]>('/');
    return response.data;
  } catch (error) {
    console.error("Error fetching patients:", error);
    throw error;
  }
};