import express from 'express';
import{
    addBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
} from '../controllers/bookcontroller.js';


const router=express.Router();


router.post('/,addBook');
router.get('/,getBook');
router.get('/:id',getBookById);
router.put('/:id',updateBook);
router.delete('/,deleteBook');


export default router;