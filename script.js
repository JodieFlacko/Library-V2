const myLibrary = []

function Book(info) {
  this.title = info.title;
  this.id = crypto.randomUUID();
  this.pages = info.pages;
  this.author = info.author;
  this.description = info.description;
  this.state = info.state;
}

function addBookToLibrary(bookInfo){
  const book = new Book(bookInfo);
  myLibrary.push(book);
}