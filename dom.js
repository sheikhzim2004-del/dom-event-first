 document.querySelector('#list')
            .addEventListener('click', function (even) {

                if (even.target.tagName === 'LI') {
                    even.target.parentNode.removeChild(even.target);
                }
            })

        //count variable declar 
        let watermelonCount = 0;
        //btn call
        const btn = document.getElementById('btn');
        //parent call
        const ul = document.getElementById('list');

        btn.addEventListener('click', function () {
            watermelonCount++;
            const number = String(watermelonCount);


            //random system array and another
            const text = ['Tumi akta pagol.', 'Kamal bondhu amar bohut chalak', 'Likhon to toper', 'Tumi ki jano amaden Jhonkar vai akjon Actor', 'Haissokor j tumi akhono single', 'Tumi j pagol ata ki tomar bareite jane', 'Ami purai hotash', 'Pera nai chill', 'Ki j komu kono vasha nai', 'Ashole ami pagol hoiya gelam', 'Biya koira falaw'];

            //math.flore use koray rapndom number doshomik e thakbe na.
            const randomIndex = Math.floor(Math.random() * text.length);

            //arry theke  index dhorte randomtext use korte hobe
            const randomText = text[randomIndex];


            //rendom color
            const allColor = ['text-black-500', 'text-green-500', 'text-tomato-500', 'text-red-500', 'text-cyan-800', 'text-amber-500', 'text-pink-500', 'text-yellow-500', 'text-red-500', 'text-lightblue-500', ];
            const randomColorIndex = Math.floor(Math.random() * allColor.length);
            const randomColor = allColor[randomColorIndex];



            //creat element
            const newItem = document.createElement('li');
            newItem.innerText = `${number} : ${randomText}`;
            newItem.classList.add(randomColor, 'text-2xl', 'font-semibold');


            //append 
            ul.appendChild(newItem);
        })