import Book from '../models/Book.js';


export const addBook= async(req,res)=>{
    try{
        const {title,author,category,price,quantity,publishedyear}=req.body;
        const book= await Book. create({
            title,
            author,
            price,
            quantity,
            publishedyear
        });
        res.status(201).json({
            message:"Book added succesfully"

        });

    }catch (error){
        res.status(500).json({
            message:error.message
        })
    }
}

export  const gerBooks=async(req,res)=>{
    try{
        const nooks=await Book.find().sort({createdAt:-1});
        res.status(200).json(books);

    
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }

}

export const getBookById=async (req,res)=>{
    try{
        const book=await Book.findById(req.params.id);
        if(!book){
            return res.status(404).json({
                message:'Book not found'
            })
        }
        res.status(200).json(book);

    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}


export const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )

    if (!book) {
      return res.status(404).json({
        message: 'Book not found',
      })
    }

    res.status(200).json({
      message: 'Book updated successfully',
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}




export const deleteBook=async (req,res)=>{
    try{
        const book=await Book.findByIdAndDelete(req.params.id);
        if(!book){
            return res.status(404).json({
                message:'Book not found  '

            })

        }
        res.status(200).json({
            message:'Book deleted succesfully '
        })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}