


export const bubbleService = {
    async fetchData(endpoint: string, apiKey: string, baseUrl: string) {
        if (!baseUrl || !apiKey) return null;

        // Remove barras extras no final da URL para evitar erro // na chamada
        const cleanBaseUrl = baseUrl.replace(/\/+$/, '');

        try {
            const response = await fetch(`${cleanBaseUrl}/${endpoint}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error(`Erro Bubble (${response.status}):`, errorText);
                return null;
            }

            const json = await response.json();
            // O Bubble retorna os dados dentro de response.results
            return json.response?.results || [];
        } catch (error) {
            console.error("Erro de rede ao conectar com Bubble:", error);
            return null;
        }
    },

    async createObject(endpoint: string, data: any, apiKey: string, baseUrl: string) {
        if (!baseUrl || !apiKey) return null;
        const cleanBaseUrl = baseUrl.replace(/\/+$/, '');

        try {
            const response = await fetch(`${cleanBaseUrl}/${endpoint}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("Erro ao criar no Bubble:", errorData);
                return null;
            }

            return await response.json();
        } catch (error) {
            console.error("Erro de rede ao salvar no Bubble:", error);
            return null;
        }
    }
};
