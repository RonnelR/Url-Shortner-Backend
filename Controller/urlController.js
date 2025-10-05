import { nanoid } from 'nanoid'
import urlModel from '../Model/urlModel.js'


//controller for getting original url and convert to shorter url
export const getOriginalUrlController = async (req,res)=>{
    try {

        //base url
        const baseUrl = "http://localhost:3000/url"


 const {originalUrl} =req.body

 //validation
 if(!originalUrl){
            return res.send({
                message:'original url is Required'
            })
        }
//checking if already existed

        const existing = await urlModel.findOne({originalUrl})
        if(existing){
          return  res.status(200).send({
                success:true,
                message:"Already Created!",
                shortUrl:`${baseUrl}/${existing.shortUrl}`
            })
        }

        //creating code using nanoid
const test = nanoid(6)

//saving on database
const urls = await new urlModel({
    originalUrl:originalUrl,
    shortUrl:test
}).save()

    
 res.status(200).send({
            success:true,
            message:"checking!",
            shortUrl:`${baseUrl}/${test}`
        })
    
    } catch (error) {
        res.status(400).send({
            success:false,
            error:error,
            message:"Something went wrong!"
        })
    }
}

//controller for redirecting to original link
export const redirectingUrlController = async (req,res)=>{

    const {code} = req.params

    try {
        
        const redirectingUrl = await urlModel.findOne({shortUrl:code})


        if(redirectingUrl){
          return  res.redirect(redirectingUrl?.originalUrl)
        }else{
            res.status(400).send({
            success:false,
            message:"Something went wrong!"
        })
        }


    } catch (error) {
         res.status(400).send({
            success:false,
            error:error,
            message:"Something went wrong!"
        })
    }

}