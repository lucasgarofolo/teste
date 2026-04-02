const input = document.getElementById('prompt');

input.addEventListener('keydown', async (e) => {
    if (e.key === 'Enter' && input.value.trim() !== '') {
        const pergunta = input.value;
        input.value = 'Carregando...';
        
        try {
            const resposta = await ConsultarOpenAI(pergunta);
            
            const textarea = document.createElement('textarea');
            textarea.id = 'prompt';
            textarea.value = resposta;
            
            input.replaceWith(textarea);
        } catch (error) {
            input.value = 'Erro ao processar resposta.';
            console.error(error);
        }
    }
});

const trocarTema = () => {
    document.body.classList.toggle('dark-mode');
};

const ConsultarOpenAI = async (pergunta) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Bearer ");

    var raw = JSON.stringify({
        "model": "ft:gpt-4.1-nano-2025-04-14:garofoloai:lucas:DQGo7laP",
        "messages": [
            {
                "role": "system",
                "content": "Jarvis é um chatbot boca suja."
            },
            {
                "role": "user",
                "content": pergunta
            }
        ],
        "temperature": 0.2
    });

    var requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow'
    };

    const response = await fetch("https://api.openai.com/v1/chat/completions", requestOptions);
    const result = await response.json();
    return result.choices[0].message.content;
}