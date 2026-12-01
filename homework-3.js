function addBook(books, title, author, year, pages)
{
  if (!title || !author || !year || !pages)
    return;
  else if ( (year <= 0) || (pages <= 0) )
    return;

  books.push({title, author, year, pages, isRead: false, due: null});
}

function printBooks(books, message = "")
{
    let i = 1;
    let booksString = "";
    for (const book of books)
    {
        booksString += `<< ${i}. "${book.title}" -- ${book.author}, ${book.year} >>\n`;
        i++;
    }

    alert(message + booksString);
}

function countRead(books)
{
    let count = 0;

    for (const book of books) {
        if (book.isRead === true)
            count++;
    }

    return count;
}

const books = [
  {
    title: "Dune",
    author: "Frank Herbert",
    year: 1965,
    pages: 412,
    isRead: false,
    due: null
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    year: 1937,
    pages: 310,
    isRead: false,
    due: null
  },
  {
    title: "Fahrenheit 451",
    author: "Ray Bradbury",
    year: 1953,
    pages: 194,
    isRead: false,
    due: null
  },
  {
    title: "Brave New World",
    author: "Aldous Huxley",
    year: 1932,
    pages: 268,
    isRead: false,
    due: null
  }
];

addBook(books, "1984", "George Orwell", 1949, 328);

function findBooks(books, query)
{
  const foundBooks = [];
  for (const book of books) 
  {
    if (book.title.toLowerCase().includes(query.toLowerCase()))
      foundBooks.push(book);
    else if (book.author.toLowerCase().includes(query.toLowerCase()))
      foundBooks.push(book);
  }

  return foundBooks;
}

function oldestBook(books)
{
  if (books.length == 0)
    return null;

  let oldest = books[0];

  for (let index = 1; index < books.length; index++) 
  {
    const book = books[index];

    if (book.year < oldest.year)
      oldest = book;
  }

  return oldest;
}

function averagePages(books)
{
  if (!books.length)
    return 0;

  let totalPages = 0;

  for (const book of books) {
    totalPages += book.pages;
  }

  return Math.round(totalPages / books.length);
}

function markRead(books, title)
{
  if (!books || !title || !books.length)
    return;

  const foundBook = findBookByTitle(books, title);

  if (foundBook !== null)
  {
    foundBook.isRead = true;
  }
}

function borrowBook(book)
{
  if (!book)
    return;

  book.due = new Date();
  book.due.setDate(book.due.getDate() + 14);
}

function isOverdue(book)
{
  return book.due < new Date();
}

const bookOfTheDayIndex = Math.floor(Math.random() * books.length);

const borrowedBooks = [];
const readBooks = [];

// FOR TESTING
while (true)
{

  alert
  (
      `   BOOK OF THE DAY : << ${books[bookOfTheDayIndex].title} >>\n
  MAIN MENU :
      0 => EXIT\n
      1 => PRINT ALL BOOKS\n
      2 => COUNT READ BOOKS\n
      3 => FIND BOOKS BY NAME OR AUTHOR\n
      4 => OLDEST BOOK\n
      5 => AVERAGE PAGES OF ALL BOOKS\n
      6 => MARK A BOOK AS READ\n
      7 => BORROW A BOOK\n
      8 => CHECK BORROWED BOOKS FOR OVERDUE\n
      9 => PRINT ALL BORROWED BOOKS\n
      10 => PRINT ALL READ BOOKS`
  );

  const userChoice = Number(prompt("Enter your choice -> "));
  if (userChoice == 0)
    break;

  
  switch(userChoice)
  {
      case 1:
      {
        printBooks(books);
        break;
      }

      case 2:
      {
        alert(`YOU HAVE READ ${countRead(books)} BOOKS!`);
        break;
      }

      case 3:
      {
        const userInput = prompt("Enter name of the title or author of the book: ");
        
        const foundBooks = findBooks(books, userInput);

        
        if (foundBooks.length)
          printBooks(foundBooks, "FOUND BOOKS: \n");
        else
          alert("NO BOOKS WERE FOUND BY THAT TITLE/AUTHOR :(");
        
        break;
      }

      case 4:
      {
        const oldestFoundBook = oldestBook(books);
        
        if (oldestFoundBook)
          alert(`OLDEST BOOK IS : << "${oldestFoundBook.title}" -- ${oldestFoundBook.author}, ${oldestFoundBook.year} >>`);
        
        break;
      }

      case 5:
      {
        alert(`AVERAGE PAGES IN EACH BOOK IS ${averagePages(books)}`);
        break;
      }

      case 6:
      {
        const userInput = prompt("ENTER THE TITLE OF BOOK TO MARK AS READ: ");
        markRead(books, userInput);
        break;
      }

      case 7:
      {
        const userInput = prompt("ENTER THE TITLE OF BOOK TO BORROW: ")
        
        const foundBook = findBookByTitle(books, userInput);

        if (!foundBook)
        {
          alert("BOOK WITH THAT TITLE DOES NOT EXIST!");
          break;
        }
        if (foundBook.due === null)
        {
          borrowBook(foundBook);
          borrowedBooks.push(foundBook);

          /* я заметил что это не логируется после трех секунд.
           эту домашку я делал после того как мы прошли events loop,
          и я догадался что дело в нем и приоритетах. Таймоут сработает после того как закончится цикл а также
          после трех секунд. Тут решение сто процентов сделать цикл как то ассинхронным, или все сделать ассинхронным,
          но я решил не делать этого (Мы еще не прошли это тут). Так же можно было переделать все без цикла, я думаю это пофиксит но убьет большую часть
          логики написанного кода. Поэтому я оставил это как оно и есть
              Я попытался исправить эту проблему 
              заменив алерт на консоль.лог, но ничего не поменялось... */
          setTimeout(() => alert(`📚 Don't forget to return borrowed book: << "${foundBook.title}" -- ${foundBook.author}>>`), 3000);
        }

        else
        {
          alert(`YOU ALREADY BORROWED BOOK WITH TITLE << ${foundBook.title} >>`);
        }

        break; 
      }

      case 8:
      {
        let isOverdueBooksString = "";
        for (const book of borrowedBooks) {
          isOverdueBooksString += 
            `<< "${book.title}" -- ${book.author} >> ${ (book.due < new Date() ) ? "OVERDUE" : "NOT OVERDUE"} (RETURN ON: ${book.due.toLocaleDateString('ru-RU')})\n`
        }

        alert(isOverdueBooksString);
        break;
      }

      case 9:
      {
        if (borrowedBooks.length == 0)
          alert("YOU HAVE NOT BORROWED ANY BOOK!");
        else
          printBooks(borrowedBooks, "BORROWED BOOKS: \n");

        break;
      }

      case 10:
      {
        let readBooksString = "";
        for (const book of books) {
          if (book.isRead)
          {
            readBooksString += `<< "${book.title}" -- ${book.author}, ${book.year} >>\n`;
          }
        }

        if (readBooksString)
          alert(`YOU HAVE READ THESE BOOKS:\n ${readBooksString}`);
        else
          alert("YOU HAVEN'T READ ANY BOOKS YET...");
        break;
      }

      default:
        alert("ERROR! There is no such option in MAIN MENU..");
  }
}

// helper method

function findBookByTitle(books, title)
{
  if (!books || !title)
    return null;

  for (const book of books) 
  {
    if (book.title.toLowerCase().includes(title.toLowerCase()))
      return book;
  }

  return null;
}