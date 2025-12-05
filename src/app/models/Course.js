const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
const slug = require('mongoose-slug-updater');

const Course = new Schema({
  name: {type:String,maxLength:255},
  age:  {type:Number},
  description: {type:String},
  slug: { type: String, slug: "name", unique:true },
},{
  timestamps:true,
})
mongoose.plugin(slug);
Course.plugin(mongooseDelete,{ 
  deletedAt : true,
  overrideMethods: 'all'
 });

module.exports = mongoose.model('Course', Course);