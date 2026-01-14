import ProductsRepository from "@/repos/interfaces/products-repository-interface";
import ProductsSQLiteRepository from "@/repos/products-sqlite-repository";

export default class ProductsService {
    private repository: ProductsRepository;

    constructor(_repository: ProductsRepository) {
        this.repository = _repository;
    }
}
