// 1. El constructor que ya tenías
let Image = function(title, artist, date) {
    this.title = title;
    this.artist = artist;
    this.date = date;
};

// 2. Creación del objeto 'images' con sus propiedades y métodos
let images = {
    list: [],

    // Verifica si el título ya existe en la lista
    contains: function(title) {
        return this.list.some(img => img.title === title);
    },

    // Añade una nueva imagen si no existe previamente
    add: function(title, artist, date) {
        if (!this.contains(title)) {
            this.list.push(new Image(title, artist, date));
        } else {
            console.log(`La obra "${title}" ya está en la lista.`);
        }
    },

    // Muestra todas las imágenes en la consola
    show: function() {
        if (this.list.length === 0) {
            console.log("La lista está vacía.");
        } else {
            this.list.forEach(img => {
                console.log(`${img.title} (${img.artist}, ${img.date})`);
            });
        }
    },

    // Vacía la lista
    clear: function() {
        this.list = [];
        console.log("Lista vaciada.");
    }
};


// --- Prueba del script ---

// Añadimos algunas imágenes de tu lista original
images.add('Mona Lisa', 'Leonardo da Vinci', 1503);
images.add('The Starry Night', 'Vincent van Gogh', 1889);
images.add('The Girl With a Pearl Earring', 'Johannes Vermeer', 1665);

// Intentamos añadir una repetida para probar 'contains'
images.add('Mona Lisa', 'Leonardo da Vinci', 1503); 

console.log("--- Mostrando lista actual ---");
images.show();

console.log("--- Probando clear ---");
images.clear();
images.show();