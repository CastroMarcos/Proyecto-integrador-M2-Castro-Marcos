const container = document.getElementById('container');

container.classList.add(
  "container",
  "bg-secondary-subtle",
  "p-3",
  "d-flex",
  "flex-wrap",
  "justify-content-center",
);

const renderMovies = (data) => {

  console.log(data);

  data.forEach((movie) => {

    const {
      title,
      year,
      director,
      duration,
      genre,
      rate,
      poster,
    } = movie;

    const card = document.createElement('div');

    card.classList.add('card');

    const itemPoster = document.createElement('img');
    const itemTitle = document.createElement('h2');
    const itemYear = document.createElement('p');
    const itemDirector = document.createElement('p');
    const itemDuration = document.createElement('p');
    const itemGenre = document.createElement('p');
    const itemRate = document.createElement('p');

    itemTitle.textContent = title;
    itemYear.textContent = year;
    itemDirector.textContent = director;
    itemDuration.textContent = duration;
    itemGenre.textContent = genre;
    itemRate.textContent = `⭐ ${rate}`;
    itemPoster.src = poster;
    itemPoster.alt = title;

    card.append(
      itemPoster,
      itemTitle,
      itemYear,
      itemDirector,
      itemDuration,
      itemGenre,
      itemRate
    );

    container.appendChild(card);
  });
};


module.exports = renderMovies