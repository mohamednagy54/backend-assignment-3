const fs = require('node:fs')
const http = require('node:http')
const stream = require('node:stream')
const zlib = require('node:zlib')

// Part1: Core Modules ( 1.5 Grades)
/**
 * 1. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade)
    • Input Example: "./big.txt"
    • Output Example: log each chunk
 */

// const filePath = './big.txt'

// const readableStream = fs.createReadStream(filePath, {
//   encoding: 'utf-8',
// })

// readableStream.on('data', (chunk) => {
//   console.log(`Chunk: ${chunk}`)
// })

// readableStream.on('end', () => {
//   console.log('File Full Readed')
// })

/**
 * 2. Use readable and writable streams to copy content from one file to another. (0.5 Grade)
    • Input Example: "./source.txt", "./dest.txt"
    • Output Example: File copied using streams
 */

// const readableStream = fs.createReadStream('./source.txt')
// const writableStream = fs.createWriteStream('./dest.txt')

// - solved by pipe
// readableStream.pipe(writableStream)

// writableStream.on('finish', () => {
//   console.log('file copied successfully')
// })

// readableStream.on('error', (err) => {
//   console.error('Read error:', err.message)
// })

// writableStream.on('error', (err) => {
//   console.error('Write error:', err.message)
// })

// - solved by events
// readableStream.on('data', (chunk) => {
//   const isWritable = writableStream.write(chunk)
//   if (isWritable) {
//     readableStream.pause()
//   }
// })

// لما الكتابة تخلص
// writableStream.on('drain', () => {
//   readableStream.resume()
// })

// readableStream.on('end', () => {
//   writableStream.end()
//   console.log('file copied Successfully')
// })

/**
 *3. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)
    • Input Example: "./data.txt", "./data.txt.gz"
 */

// const readableStream = fs.createReadStream('./data.txt')
// const writableStream = fs.createWriteStream('./data.txt.gz')

// stream.pipeline(readableStream, zlib.createGzip(), writableStream, (err) => {
//   if (err) {
//     console.error('Pipeline failed', err.message)
//   }
//   console.log('File compressed successfully')
// })

// Part2: Simple CRUD Operations Using HTTP ( 5.5 Grades):

// function convertToString(data) {
//   return JSON.stringify(data)
// }

// const server = http.createServer((req, res) => {
//   const { url, method } = req
//   console.log(url, method)

//   if (url === '/users' && method === 'POST') {
//     let data = ''

//     req.on('data', (chunk) => {
//       data += chunk
//     })

//     req.on('end', () => {
//       // convert data to object
//       data = JSON.parse(data)
//       // read users data
//       let oldData = fs.readFileSync('./users.json', { encoding: 'utf-8' })
//       // convert users to array
//       oldData = JSON.parse(oldData)
//       // check if email exists
//       const emailExists = oldData.find((user) => user.email === data.email)
//       if (emailExists) {
//         res.writeHead(409, { 'content-type': 'application/json' })
//         return res.end(
//           convertToString({ message: 'Email already exists', success: false })
//         )
//       }

//       // add id to user
//       data.id = oldData.length > 0 ? oldData.at(-1).id + 1 : 1

//       // push data to oldData
//       oldData.push(data)

//       // write to file

//       fs.writeFileSync('./users.json', convertToString(oldData))

//       // send response
//       res.writeHead(201, { 'content-type': 'application/json' })
//       res.end(
//         convertToString({ message: 'User created successfully', success: true })
//       )
//     })
//   } else if (url.startsWith('/users') && method === 'PUT') {
//     const id = url.split('/')[2]

//     let data = ''

//     req.on('data', (chunk) => {
//       data += chunk
//     })

//     req.on('end', () => {
//       // convert data to object
//       data = JSON.parse(data)

//       // read users data
//       let users = fs.readFileSync('./users.json', { encoding: 'utf-8' })
//       users = JSON.parse(users)

//       // check if user exist by id
//       const indexUserExist = users.findIndex((user) => user.id == id)

//       if (indexUserExist === -1) {
//         res.writeHead(404, { 'content-type': 'application/json' })
//         return res.end(
//           convertToString({ message: 'User not found', success: false })
//         )
//       }

//       // update user
//       Object.assign(users[indexUserExist], data)

//       // write to file
//       fs.writeFileSync('./users.json', convertToString(users))

//       // send response
//       res.writeHead(200, { 'content-type': 'application/json' })
//       res.end(
//         convertToString({
//           message: 'User updated successfully',
//           success: true,
//         })
//       )
//     })
//   } else if (url === '/users' && method === 'GET') {
//     // read file
//     let users = fs.readFileSync('./users.json', 'utf-8')

//     // convert users to array
//     users = JSON.parse(users)
//     // send response
//     res.writeHead(200, { 'content-type': 'application/json' })
//     res.end(convertToString({ success: true, users }))
//   } else if (url.startsWith('/users') && method === 'DELETE') {
//     const id = url.split('/')[2]
//     let users = fs.readFileSync('./users.json', { encoding: 'utf-8' })
//     users = JSON.parse(users)
//     // check if user exist by id
//     const existed = users.findIndex((user) => user.id == id)

//     if (existed === -1) {
//       res.writeHead(404, { 'content-type': 'application/json' })
//       return res.end(
//         convertToString({ message: 'User not found', success: false })
//       )
//     }

//     const deletedUser = users.splice(existed, 1)[0]

//     // write to file
//     fs.writeFileSync('./users.json', convertToString(users))
//     res.writeHead(200, { 'content-type': 'application/json' })
//     res.end(
//       convertToString({
//         message: 'User deleted Successfully',
//         success: true,
//         user: deletedUser,
//       })
//     )
//   } else if (url.startsWith('/users') && method === 'GET') {
//     const id = url.split('/')[2]
//     let users = fs.readFileSync('./users.json', { encoding: 'utf-8' })
//     users = JSON.parse(users)

//     // get user by id
//     const user = users.find((user) => user.id == id)
//     if (!user) {
//       res.writeHead(404, { 'content-type': 'application/json' })
//       return res.end(
//         convertToString({ message: 'User not found', success: false })
//       )
//     }

//     res.writeHead(200, { 'content-type': 'application/json' })
//     res.end(convertToString({ success: true, user }))
//   } else {
//     res.writeHead(404, { 'content-type': 'application/json' })
//     res.end(convertToString({ message: 'Invalid URL', success: false }))
//   }
// })

// let port = 3000

// server.listen(port, () => {
//   console.log(`server is running on port: ${port}`)
// })

// Part3: Node Internals (3 Grades):

/**
 * 1. What is the Node.js Event Loop? (0.5 Grade)
 */

/**
 * هي آلية مسؤولة عن تنفيذ الكود ال asynchronous الغير متزامن
 * النود بتشتغل علي single thread يعني بيشتغل علي thread واحد
 * لكن ال event loop بيخليه يقدر يتعامل مع طلبات كتيير من غير ما يعمل block علي ال thread
 */

/**
 * 2. What is Libuv and What Role Does It Play in Node.js? (0.5 Grade)
 */

/**
 * هي مكتبة مكتوبة ب c++
 * بتسمح للنود انها تتعامل مع الملفات  والمجلدات وهيا كمان اللي بتدير العمليات اللي بتتم في ال event loop
 */

/**
 * 3. How Does Node.js Handle Asynchronous Operations Under the Hood? (0.5 Grade)
 */

/**
 * لما بيكون فيه كود async الكود ده بيتنقل من ال call stack يروح ل webAPI
 * كل الاكواد ال ASYNC ببتخزن وتتنفذ في ال web api
 * بعد ما الكود ده بيتنفذ بيتخزن في ال callback Queue بالترتيب
 * يقوم ال event loop يشيك علي ال call stack لو كانت خلصت تنفيذ الكود ال sync بتاعها
 * لو خلصت يقوم مخرج كود كود من ال Queue to call stack ويظهر الناتج
 *
 */

/**
 * 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? (0.5 Grade)
 */

/**
 * Call Stack
 * دي زي الطابور اللي الكود بيتنفذ فيه
 * بيتنفذ فيها اي كود blocking or sync
 * وأي فنكشن يتعملها call بتتخزن فيها
 */

/**
 * Callback Queue
 * دي بيتخزن فيها اي عملية async لما تخلص الناتج او ال callback بتاعها بيتخزن فيها
 */

/**
 * Event Loop
 * دي وظيفتها انها تشيك علي ال call stack لو فاضية ياخد اول callback in queue ويشغله
 * وهيا المسؤولة عن تنفيذ كود ال async من غير ما ال thread يقف
 */

/**
 * 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? (0.5 Grade)
 */

/**
 * هيا ال threads الخاصة ب cpu وعادة بتكون 4 ونقدر نتعامل معاهم عن طريق مكتبة libuv
 * بنستخدمه لتشغيل العمليات الثقيلة او اللي بتحتاج وقت طويل
 * زي قراءة وكتابة الملفات والتشفير
 * بعد التنفيذ في ال thread pool النتيجة بترجع ل callback -> event loop check -> callstack
 */

/**
 * 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution? (0.5 Grade)
 */

/**
 * blocking / synchronous
 * بتشتغل line by line يعني ال thread هيقف لحد ما الكود يتنفذ
 *
 */
/**
 * Non-blocking / Asynchronous
 * الكود ال async بيتنفذ في الخلفية
 * والكود ال sync بيتنفذ عادي line by line لحد ما يخلص خالص
 * بعد ما ينفذ كل العمليات ال sync يطلع ناتج عمليات ال async
 *
 */
