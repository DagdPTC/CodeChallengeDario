// 1. Definimos el constructor original
let Image = function(title, artist, date) {
    this.title = title;
    this.artist = artist;
    this.date = date;
};

// 2. NUEVO: Añadimos el método show al PROTOTIPO de Image (Ejercicio 4)
Image.prototype.show = function() {
    console.log(`${this.title} (${this.artist}, ${this.date})`);
};

// 3. Creamos el objeto base 'images' (Ejercicio 3)
let images = {
    list: [],
    contains: function(title) {
        return this.list.some(img => img.title === title);
    },
    add: function(title, artist, date) {
        if (!this.contains(title)) {
            this.list.push(new Image(title, artist, date));
        }
    },
    clear: function() {
        this.list = [];
    },
    // Este show será sobreescrito más abajo, pero lo definimos inicialmente
    show: function() {
        this.list.forEach(img => console.log(img.title));
    }
};

// 4. NUEVO: Complementamos el objeto con los métodos del Ejercicio 4
// (Aquí es donde daba error si 'let images' no existía arriba)

images.edit = function(title, artist, date) {
    let image = this.list.find(img => img.title === title);
    if (image) {
        image.artist = artist;
        image.date = date;
    }
};

images.delete = function(title) {
    let index = this.list.findIndex(img => img.title === title);
    if (index !== -1) {
        this.list.splice(index, 1);
    }
};

// 5. MODIFICAMOS el método show para que use el show del prototipo
images.show = function() {
    if (this.list.length === 0) {
        console.log("La lista está vacía.");
    } else {
        this.list.forEach(img => img.show()); // Llama al Image.prototype.show
    }
};

// --- PRUEBA DE FUEGO ---
images.add('Mona Lisa', 'Leonardo da Vinci', 1503);
images.add('The Last Supper', 'Leonardo da Vinci', 1495);
images.show();

console.log("--- Editando ---");
images.edit('Mona Lisa', 'Leo Da Vinci', 1504);
images.show();

console.log("--- Borrando ---");
images.delete('The Last Supper');
images.show();