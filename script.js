const myLibrary = [
  {
    title: "JavaScript: The Good Parts",
    pages: 176,
    author: "Douglas Crockford",
    description: "An in-depth look at the best features of JavaScript.",
    state: "available",
  },
  {
    title: "Eloquent JavaScript",
    pages: 472,
    author: "Marijn Haverbeke",
    description: "A modern introduction to programming.",
    state: "checked out"
  },
]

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

function displayLibrary(){
  const libraryContainer = document.querySelector(".library-container")
  for (const book of myLibrary){
    bookCard = createBookCard(book)
    libraryContainer.appendChild(bookCard)
  }
}

function createBookCard(bookInfo){
  const bookCard = document.createElement("div")
  const bookTitle = document.createElement("h3")
  const bookId = document.createElement("div")
  const bookPages = document.createElement("div")
  const bookAuthor = document.createElement("div")
  const bookDescription = document.createElement("div")
  const bookState = document.createElement("div")

  bookTitle.textContent = bookInfo.title
  bookId.textContent = bookInfo.id
  bookPages.textContent = bookInfo.pages
  bookAuthor.textContent = bookInfo.author
  bookDescription.textContent = bookInfo.description
  bookState.textContent = bookInfo.state

  bookCard.appendChild(bookTitle)
  bookCard.appendChild(bookId)
  bookCard.appendChild(bookPages)
  bookCard.appendChild(bookAuthor)
  bookCard.appendChild(bookDescription)
  bookCard.appendChild(bookState)

  return bookCard
}