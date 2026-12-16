const herbs = [
    {
        tags: ['aloe vera'],
        name: 'Aloe Vera',
        image: './images/aloevera.png',
        uses: 'Skin irritation, burns, eczema, sunburn, digestive, discomfort, hair/scalp hydration, immune support, anti-aging, wounds, rashes, dry lips, fever',
        preparations: 'Gel, cream, lotion, mask, balm, oil, serum, compress, drink',
        properties: 'Soothing, hydrating, reduces inflammation, promotes healing, cooling, antibacterial',
        warnings: 'Not for deep wounds, test for sensitivity, caution in pregnancy'
    },
    {
        tags: ['ashwagandha'],
        name: 'Ashwagandha',
        image: './images/ashwagandha.png',
        uses: 'Fatigue, stress, hormonal imbalance, sleep difficulties, reproductive support, anxiety, vitality, adrenal support, anti-aging',
        preparations: 'Powder, capsule, tonic, tea, serum',
        properties: 'Adaptogen, stress relief, balances cortisol and hormones, promotes restful sleep, improves stamina',
        warnings: 'Can cause drowsiness, consult with thyroid meds, pregnancy, or autoimmune conditions'
    },
    {
        tags: ['basil'],
        name: 'Basil',
        image: './images/basil.png',
        uses: 'Immune support, stress, digestion, sleep aid, energy, focus, reproductive health, lung health, PMS',
        preparations: 'Tea, infusion, powder blend, capsule, tonic',
        properties: 'Adaptogen, anti-stress, immune booster, balances blood sugar, anti-inflammatory, promotes restful sleep',
        warnings: 'Consult for thyroid disorders, pregnancy, or hormone-sensitive conditions'
    },
    {
        tags: ['elderberry'],
        name: 'Elderberry',
        image: './images/elderberry.png',
        uses: 'Immune boost, colds, flu, fever, coughs, sore throat',
        preparations: 'Syrup, tea, infusion, tonic, elixir',
        properties: 'Antiviral, immune-boosting, reduces duration and severity of illness',
        warnings: 'Must be cooked to remove toxins, raw berries toxic, allergy possible'
    },
    {
        tags: ['peppermint'],
        name: 'Peppermint',
        image: './images/peppermint.png',
        uses: 'Headaches, digestive upset, cough, nausea, stress, congestion, fever, bloating, energy, PMS, sinus, oral care',
        preparations: 'Tea, syrup, rinse, oil, remedy, steam, compress, lip balm',
        properties: 'Cooling, relaxing smooth muscle, clears sinuses, relieves tension, antibacterial (mild), relieves headaches',
        warnings: 'Can worsen heartburn/GERD, avoid in infants, patch test for oil, high doses not recommended in pregnancy'
    }
];

const herbContainer = document.querySelector("#herb-container");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector(".search-input");

displayHerb(herbs[0]);

function displayHerb(herb){
	herbContainer.innerHTML = `
		<article class="card">
			<img src="${herb.image}" alt="${herb.name}">
			<div class="content">
				<span class="tags">${herb.tags.join(", ")}</span>
				<h2>${herb.name}</h2>
                <h3>Uses:</h3>
				<p>${herb.uses}</p>
                <h3>Preparations:</h3>
                <p>${herb.preparations}</p>
                <h3>Properties:</h3>
                <p>${herb.properties}</p>
                <h3>Warnings:</h3>
                <p>${herb.warnings}</p>
			</div>
		</article>
	`;
}

searchForm.addEventListener("submit", function(event) {
	event.preventDefault();

	const searchTerm = searchInput.value.toLowerCase().trim();

	const foundHerb = herbs.find(herb =>
		herb.name.toLowerCase().includes(searchTerm) ||
		herb.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
		herb.uses.toLowerCase().includes(searchTerm) ||
		herb.properties.toLowerCase().includes(searchTerm) ||
		herb.preparations.toLowerCase().includes(searchTerm)
	);

	if (foundHerb) {
		displayHerb(foundHerb);
	}
	else {
		herbContainer.innerHTML = "<p>No herb information added yet.</p>";
	}
});

