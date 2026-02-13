import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name)
    private productModel: Model<ProductDocument>,
  ) {}

  // ✅ แก้ตรงนี้
  findAll() {
    return this.productModel.find().exec();
  }

  create(data: { name: string; price: number; description?: string }) {
    return this.productModel.create(data);
  }
}
