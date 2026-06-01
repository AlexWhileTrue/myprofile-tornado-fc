const news = [
    {
        title: "Изменение времени тренировки",
        text: "Тренировка перенесена на 19:00."
    },
    {
        title: "Новый турнир",
        text: "Открыта регистрация на зимний кубок."
    },
    {
        title: "Фотоотчёт",
        text: "Добавлены фотографии с последнего матча."
    }
];

const newsList = document.getElementById("newsList");

news.forEach(item => {

    const div = document.createElement("div");
    div.classList.add("news-item");

    div.innerHTML = `
        <h4>${item.title}</h4>
        <p>${item.text}</p>
    `;

    newsList.appendChild(div);
});

const trainingNews = document.getElementById("trainingNews");
const clubNews = document.getElementById("clubNews");
const matchesNews = document.getElementById("matchesNews");

window.onload = () => {

    trainingNews.checked =
        localStorage.getItem("trainingNews") === "true";

    clubNews.checked =
        localStorage.getItem("clubNews") === "true";

    matchesNews.checked =
        localStorage.getItem("matchesNews") === "true";
};

document.getElementById("saveBtn")
.addEventListener("click", () => {

    localStorage.setItem(
        "trainingNews",
        trainingNews.checked
    );

    localStorage.setItem(
        "clubNews",
        clubNews.checked
    );

    localStorage.setItem(
        "matchesNews",
        matchesNews.checked
    );

    document.getElementById("message").textContent =
        "Настройки успешно сохранены";
});