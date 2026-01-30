import Joi from "joi";

export const dataSchema =Joi.object({
      city:Joi.string().required(),
      station:Joi.string().required()
})

export const emailSchema =Joi.object({
      email:Joi.string().required()
})

export const updateSchema =Joi.object({
      email:Joi.string().required(),
      role:Joi.string().required()
})