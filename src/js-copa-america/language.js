import { languageSelect, h1, edition, player, position, team, country, goals, games, SelectedYear, flagLanguage } from './index.js';
const classification = document.querySelector(".title-header th:nth-child(1)");
const assists = document.querySelector(".title-header th:nth-child(7)");

function updateLanguage(){
    let selectedLanguage = languageSelect.value;

    if (selectedLanguage === "Pt-BR"){
        flagLanguage.src = `src/icones/brasilflag.png`;
        h1.textContent = `Artilheiros Copa America ${SelectedYear}`;
        classification.textContent = "Nº";
        edition.textContent = "Edição";
        player.textContent = "Jogador";
        position.textContent = "Posição";
        team.textContent = "Time";
        country.textContent = "País";
        goals.textContent = "Gols";
        assists.textContent = "Ass";
        games.textContent = "Jogos";
    }else if (selectedLanguage === "En-UK"){
        flagLanguage.src = `src/icones/unitedkingdom.png`;
        h1.textContent = `Copa America Top Scorers ${SelectedYear}`;
        classification.textContent = "No.";
        edition.textContent = "Edition";
        player.textContent = "Player";
        position.textContent = "Position";
        team.textContent = "Team";
        country.textContent = "Country";
        goals.textContent = "Goals";
        assists.textContent = "Assists";
        games.textContent = "Games";
    }

    document.querySelectorAll(".title-header th").forEach(header => {
        header.dataset.label = header.textContent;
    });
}

export { updateLanguage };