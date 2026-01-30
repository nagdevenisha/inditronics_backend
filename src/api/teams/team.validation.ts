import Joi from "joi";



export const teamSchema = Joi.object({
      id: Joi.string().required(),
      name: Joi.string().required(),
      city: Joi.string().required(),
      station:Joi.string().required(),
      leadName: Joi.string().required(),
      members:Joi.string().required(),
})