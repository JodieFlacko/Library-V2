const myLibrary = [
  {
    title: "JavaScript: The Good Parts",
    id: 1243414,
    pages: 176,
    author: "Douglas Crockford",
    description: "An in-depth look at the best features of JavaScript.",
    state: "available",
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

function removeBookFromLibrary(event){
  const index = myLibrary.findIndex(book => book.id == event.target.dataset.id)
  myLibrary.splice(index, 1)
  displayLibrary()
}

function displayLibrary(){
  const libraryContainer = document.querySelector(".library-container")

  //clear library container
  libraryContainer.textContent = ''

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
  // button to remove the book
  const removeBookButton = createRemoveButton()
  removeBookButton.setAttribute("data-id", bookInfo.id)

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
  bookCard.appendChild(removeBookButton)

  function createRemoveButton(){
  const button = document.createElement("button")
  button.addEventListener("click", removeBookFromLibrary)
  button.textContent = "Remove Book"

  return button
}

  return bookCard
}

(function dialogHandler(){
  const newBookButton = document.querySelector("#new-book") 
  const formDialog = document.querySelector("#new-book-dialog")
  const confirmBookDataButton = document.querySelector("#enter-book-data")
1
  newBookButton.addEventListener("click", openDataDialog)
  confirmBookDataButton.addEventListener("click", submitFormData)

  function openDataDialog(){
    formDialog.showModal()
  }

  function submitFormData(event){
    event.preventDefault()
    const bookData = getFormData()
    addBookToLibrary(bookData)
    displayLibrary()
    formDialog.close()
  }

  function getFormData(){
    const form = document.querySelector("#new-book-form")
    const formData = new FormData(form);

    const data = Object.fromEntries(formData.entries());
    return data
  }

})()

displayLibrary()