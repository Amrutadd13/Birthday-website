# 🛡️ HeartScript- Java Spring Boot Backend

The secure, zero-knowledge backend for WishVault. Engineered to safely receive, encrypt, and ephemerally serve birthday surprise media without any risk of misuse.

---

## 🔒 Security Architecture Highlights

1. **Unguessable 128-Bit Cryptographic Tokens**: Every wish is referenced by a cryptographically random token (`/wish/x92b-8a1...`). It cannot be enumerated or brute-forced.
2. **Strict Search Engine Blocking (`X-Robots-Tag`)**: Headers enforce `noindex, nofollow, noarchive` so search engine crawlers and bots never scrape or index personal links.
3. **Passcode Protection with BCrypt**: Secret 4-digit PINs are hashed using industry-standard BCrypt before hitting the database.
4. **AES-256 Content Encryption**: Personal heartfelt messages and file references are encrypted using AES-256.
5. **Automated Scheduled Auto-Destruction (Spring Cron)**: A background task (`PurgeExpiredWishesTask`) executes on schedule to permanently delete both database records and physical media files from disk once the expiry deadline passes (24h, 7d, 30d).

---

## 🚀 Beginner Quickstart: How to Run on Windows

### Step 1: Install Java 17+ (JDK)
If you don't have Java installed on your machine yet, open PowerShell and run:
```powershell
winget install EclipseAdoptium.Temurin.17.JDK
```
*Or download the Windows installer directly from [Adoptium Temurin](https://adoptium.net/).*

Verify installation:
```powershell
java -version
```

### Step 2: Install Maven (Optional or use IDE)
You can run the backend directly from any IDE like **IntelliJ IDEA** or **VS Code** by simply opening the `backend` folder and running `WishVaultApplication.java`.

Or run with Maven:
```powershell
mvn spring-boot:run
```

The server will launch at:
`http://localhost:8080`

---

## 📡 REST API Reference

| Method | Endpoint | Purpose | Security |
|---|---|---|---|
| `POST` | `/api/wishes` | Creates wish & uploads files | Multipart, AES-256 encryption |
| `GET` | `/api/wishes/{token}` | Checks status & metadata | `X-Robots-Tag: noindex` |
| `POST` | `/api/wishes/{token}/unlock` | Verifies PIN & returns content | BCrypt hash verification |

---

## 🗄️ In-Memory Database (H2)
For instant beginner convenience, the project is configured with an embedded H2 database.
You can view the live database console at:
`http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:wishvaultdb`
- Username: `sa`
- Password: *(leave blank)*
