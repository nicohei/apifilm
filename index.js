var bySearch = "mat";
var randomPage = (Math.round((Math.random() * 226) / 10))
var randomArr1 = (Math.round((Math.random() * 10)))
var randomArr2 = (Math.round((Math.random() * 10)))
var randomArr3 = (Math.round((Math.random() * 10)))


const randomAPI1 = `https://www.omdbapi.com/?s=${bySearch}&page=${randomPage}&apikey=e354702`;
fetch(randomAPI1)
    .then((response) => response.json())
    .then((data) => {
        console.log(data.Search[randomArr1]);
        var poster1 = data.Search[randomArr1].Poster
        console.log(poster1);
        document.getElementById("aImg1").src = poster1

        var poster2 = data.Search[randomArr2].Poster
        console.log();

        document.getElementById("aImg2").src = poster2

        var poster3 = data.Search[randomArr3].Poster

        document.getElementById("aImg3").src = poster3
})
        document.getElementById("søk").addEventListener("click", function () {
            let apiKey = "e354702"
            let title = document.getElementById("data").value.toLowerCase()
            let myApi = `https://www.omdbapi.com/?t=${title}&apikey=${apiKey}`
            fetch(myApi)
                .then(response => response.json())
                .then(data => {
                    console.log(data);
                    let tittel = data.Title
                    let image = data.Poster
                    let årstall = data.Year
                    let regissør = data.Director
                    let sjanger = data.Genre
                    let plot = data.Plot

                    document.getElementById("tittel").innerHTML = tittel
                    document.getElementById("image").src = image
                    document.getElementById("årstall").innerHTML = "Year: " + årstall
                    document.getElementById("regissør").innerHTML = "Director: " + regissør
                    document.getElementById("sjanger").innerHTML = "Genre: " + sjanger
                    document.getElementById("plot").innerHTML = "Plot: " + plot

                    var bySearch = "mat";
                    var randomPAge = (Math.round((Math.random() * 226) / 10))
                    var randomArr1 = (Math.round((Math.random() * 10)))
                    var randomArr2 = (Math.round((Math.random() * 10)))
                    var randomArr3 = (Math.round((Math.random() * 10)))


                    const randomAPI2 = `https://www.omdbapi.com/?s=${bySearch}&page=${randomPAge}&apikey=${apiKey}`;
                    fetch(randomAPI2)
                        .then((response) => response.json())
                        .then((data) => {
                            console.log(data.Search[randomArr1]);
                            var poster1 = data.Search[randomArr1].Poster
                            console.log(poster1);
                            document.getElementById("aImg1").src = poster1

                            var poster2 = data.Search[randomArr2].Poster
                            console.log();

                            document.getElementById("aImg2").src = poster2

                            var poster3 = data.Search[randomArr3].Poster

                            document.getElementById("aImg3").src = poster3

                        });
                })
        })
