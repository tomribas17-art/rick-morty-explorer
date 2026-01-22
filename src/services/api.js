const BASE_URL = 'https://rickandmortyapi.com/api';

export const getCharacters = async (name = '') => {
  try {
    const response = await fetch(`${BASE_URL}/character/?name=${name}`);
    if (!response.ok) {
        if(response.status === 404) return { results: [] };
        throw new Error('Erro ao buscar dados');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

export const getCharacterById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/character/${id}`);
    if (!response.ok) throw new Error('Personagem não encontrado');
    return await response.json();
  } catch (error) {
    throw error;
  }
};