'use strict';

document.addEventListener('DOMContentLoaded', () => {

    const movieDB = {
        movies: [
            "Логан",
            "Лига справедливости",
            "Ла-ла лэнд",
            "Одержимость",
            "Скотт Пилигрим против..."
        ]
    };

    let allAdvImg = document.querySelectorAll('.promo__adv img'),
        advTitle = document.querySelector('.promo__adv-title'),
        genreTitle = document.querySelector('.promo__genre'),
        genreBackground = document.querySelector('.promo__bg'),
        filmList = document.querySelector('.promo__interactive-list'),
        addForm = document.querySelector('form.add'),
        addInput = addForm.querySelector('.adding__input'),
        favoriteMovie = addForm.querySelector('[type="checkbox"]');

            addForm.addEventListener('submit', (event) => {
                event.preventDefault();

                let newFilm = addInput.value;
                const favorite = favoriteMovie.checcked;

                if (newFilm) {
                    if (newFilm.length > 21) {
                        newFilm = `${newFilm.substring(0, 22)}...`;
                    };

                    movieDB.movies.push(newFilm);
                    sortArray(movieDB.movies);

                    createMovieList(movieDB.movies, filmList);
                    event.target.reset();
                };
            })

    const deleteFunct = (adv) => {
        adv.forEach(element => {
            element.remove();
        });
    };

    const someChanges = () => {
        genreTitle.textContent = 'Драма';
        genreBackground.style.backgroundImage = 'url("img/bg.jpg")';
    };

    const sortArray = (arr) => {
        arr.sort();
    };

    function createMovieList(films, parent) {
        parent.innerHTML = "";

        films.forEach((item, index) => {

            let newFilm = document.createElement('li');
            newFilm.classList.add('promo__interactive-item');
            newFilm.textContent = `${index + 1}. ${item}`;

            let deleteBtn = document.createElement('div');
            deleteBtn.classList.add('delete');
            newFilm.append(deleteBtn);

            deleteBtn.addEventListener('click', () => {
                movieDB.movies.splice(index, 1);
                createMovieList(movieDB.movies, parent);
            });

            parent.append(newFilm);
        });
    };

    deleteFunct(allAdvImg);
    someChanges();
    sortArray(movieDB.movies);
    createMovieList(movieDB.movies, filmList);
})


