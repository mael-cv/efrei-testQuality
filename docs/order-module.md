**Conventions & Architecture — Order Module**

- **Responsibility separation**: The module follows a simple layered approach: controller (HTTP layer), use-case (application/business rules), repository (persistence interface) and TypeORM implementation (infrastructure). Each file has a single responsibility.

- **Naming**: classes end with their role (`UseCase`, `Controller`, `Repository`). Files are named using kebab or camel case consistent with the repository.

- **Validation & Clean Code**:
  - All validations live in the use case to keep the controller thin.
  - Use semantic variable names (e.g. `productsCount`) and early returns (throwing errors early) to keep happy path simple.
  - Magic numbers are replaced by named constants in `src/module/order/constants.ts` (`MIN_PRODUCTS`, `MAX_PRODUCTS`, `MIN_TOTAL_PRICE`, `MAX_TOTAL_PRICE`).

- **Error handling**: The use case throws domain-friendly errors (plain `Error` with a message). The controller maps these to `400` responses. Unexpected errors return `500`.

- **Persistence**: The `CreateOrderRepository` interface defines the persistence contract. `CreateOrderTypeOrmRepository` implements it with TypeORM and uses `AppDataSource.getRepository(Order).save()`.

- **Database fields**: `Order.createdAt` relies on TypeORM's `@CreateDateColumn`. The use case sets a fallback `new Date()` before saving.

- **API contract**: `POST /order` JSON body expects `{ "productIds": number[], "totalPrice": number }`.
  - `productIds` must contain between `MIN_PRODUCTS` and `MAX_PRODUCTS` items.
  - `totalPrice` must be a number between `MIN_TOTAL_PRICE` and `MAX_TOTAL_PRICE`.

- **Testing guidance**: Unit tests should mock the repository. Integration/e2e tests should run with a test DB (existing test infra in repo uses Testcontainers/Postgres).
