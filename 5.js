const createBookCollection={
    books: new Set(),
    id:1,
    create(sarlovha,muallif,holat){
        const book={
            id: this.id++,
            sarlovha,
            muallif,
            holat
        }
        this.books.add(book)
        return book;
    },
    findOne(son){
        for(let book of this.books){
            if(book.id ===son){
                return book;
            }
        }
        return "Topilmadi";
    },
    findAll(){
        return Array.from(this.books)
    },
    filterByAuthor(oti){
        return Array.from(this.books).filter(book =>book.muallif ==oti)
    },
    filterByReaded(){
        return Array.from(this.books).filter(book =>book.holat===true);
    },
    deleteOne(id) {
        for (let book of this.books) {
            if (book.id === id) {
                this.books.delete(book);
                return book;
            }
        }
        return "Failed";
    },
    deleteMany() {
        this.books.clear();
        this.id = 1;
        return "Barcha kitoblar ucirildi";
    }
};
createBookCollection.create("The Hobbit", "J.R.R. Tolkien", false);
createBookCollection.create("The Lord of the Rings", "J.R.R. Tolkien", true);
createBookCollection.create("Harry Potter", "J.K. Rowling", true);

console.log("Barcha kitoblar:", createBookCollection.findAll());
console.log("ID=2 kitob:", createBookCollection.findOne(2));
console.log("Avtor buyicha kitoblari:", createBookCollection.filterByAuthor("J.R.R. Tolkien"));
console.log("Uqilgan kitoblar:", createBookCollection.filterByReaded());
console.log("ID=1 ni uchirish:", createBookCollection.deleteOne(1));
console.log("Qolgan kitoblar:", createBookCollection.findAll());
console.log("Barchasini uchirish:", createBookCollection.deleteMany());
console.log("Qolgan kitoblar:", createBookCollection.findAll());

