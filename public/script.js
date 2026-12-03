const bookForm = document.getElementById('bookForm');
const bookList = document.getElementById('bookList');


const API ='/api/books';


async function loadBooks(){
      const response = await fetch(API);
      const books = await response.json();


      displayBooks(books);

}


function displayBooks(books){
    bookList.innerHTML ='';
    books.foreach(book =>{
         const rtoe = docukenet.createelemennt('tr');

         const values =[
            book.title,
            book.author,
            book.category,
            book.price,
            book.quantity
         ];


          values.forEach (value =>{
            const td = document.createElement('td');
                td.textContenet = value;
                row.appendChild(td);

            
          });

          const action = document.createAttributeElement('td');
          

          const editBtn = document.createElement('button');
          editBtn.textContent = 'Edit';
          editBtn.className = 'edit';
          editBtn.onclick = () => editBook(book._id);


          const deleteBtn = document.createElement('button');
          deleteBtn.textContent = 'Delete';
   deleteBtn.className = 'delete';
    deleteBtn.onclick = () => deleteBook(book._id);

    action.append(editBtn, deleteBtn);

    row.appendChild(action);

    bookList.appendChild(row);
});
}


// ADD OR UPDATE BOOK
bookForm.addEventListener('submit', async (e) => {

    e.preventDefault();


    const id = document.getElementById('bookId').value;


    const book = {
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        category: document.getElementById('category').value,
        price: document.getElementById('price').value,
        quantity: document.getElementById('quantity').value,
        publishedYear: document.getElementById('publishedYear').value
    };

    const url = id ? `${API}/${id}` : API;

    const method = id ? 'PUT' : 'POST';

    const response = await fetch(url, {
        method,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(book)
    });

    const result = await response.json();

    alert(result.message);

    bookForm.reset();

    document.getElementById('bookId').value = '';

    document.getElementById('submitBtn').textContent = 'Add Book';

    loadBooks();
});


// EDIT BOOK
async function editBook(id) {

    const response = await fetch(`${API}/${id}`);

    const book = await response.json();

    document.getElementById('bookId').value = book._id;

    document.getElementById('title').value = book.title;

    document.getElementById('title').value = book.title;
    document.getElementById('author').value = book.author;
    document.getElementById('category').value = book.category;
    document.getElementById('price').value = book.price;
    document.getElementById('quantity').value = book.quantity;
    document.getElementById('publishedYear').value =
        book.publishedYear || '';

    document.getElementById('submitBtn').textContent = 'Update Book';
}


// DELETE BOOK
async function deleteBook(id) {

    if (!confirm('Are you sure you want to delete this book?')) {
        return;
    }

    const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
    });

    const result = await response.json();

    alert(result.message);

    loadBooks();
}


// INITIAL LOAD
loadBooks();
