import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'labSamples';

export const storageService = {
  // Obtener todas las muestras
  async getAllSamples() {
    try {
      const existingSamples = await AsyncStorage.getItem(STORAGE_KEY);
      return existingSamples ? JSON.parse(existingSamples) : [];
    } catch (error) {
      console.error('Error getting samples:', error);
      throw new Error('Error al obtener las muestras: ' + error.message);
    }
  },

  // Guardar una nueva muestra
  async saveSample(sampleData) {
    try {
      const samples = await this.getAllSamples();
      
      const newSample = {
        ...sampleData,
        createdAt: new Date().toISOString(),
        id: Date.now().toString()
      };
      
      samples.push(newSample);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(samples));
      
      return newSample;
    } catch (error) {
      console.error('Error saving sample:', error);
      throw new Error('Error al guardar la muestra: ' + error.message);
    }
  },

  // Buscar muestra por ID
  async getSampleById(id) {
    try {
      const samples = await this.getAllSamples();
      return samples.find(sample => sample.id === id || sample.sampleId === id);
    } catch (error) {
      console.error('Error getting sample by ID:', error);
      throw new Error('Error al buscar la muestra: ' + error.message);
    }
  },

  // Actualizar muestra existente
  async updateSample(id, updatedData) {
    try {
      const samples = await this.getAllSamples();
      const sampleIndex = samples.findIndex(sample => sample.id === id);
      
      if (sampleIndex === -1) {
        throw new Error('Muestra no encontrada');
      }
      
      samples[sampleIndex] = {
        ...samples[sampleIndex],
        ...updatedData,
        updatedAt: new Date().toISOString()
      };
      
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(samples));
      return samples[sampleIndex];
    } catch (error) {
      console.error('Error updating sample:', error);
      throw new Error('Error al actualizar la muestra: ' + error.message);
    }
  },

  // Eliminar muestra
  async deleteSample(id) {
    try {
      const samples = await this.getAllSamples();
      const filteredSamples = samples.filter(sample => sample.id !== id);
      
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filteredSamples));
      return true;
    } catch (error) {
      console.error('Error deleting sample:', error);
      throw new Error('Error al eliminar la muestra: ' + error.message);
    }
  },

  // Limpiar todas las muestras (para desarrollo/pruebas)
  async clearAllSamples() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing samples:', error);
      throw new Error('Error al limpiar las muestras: ' + error.message);
    }
  }
};