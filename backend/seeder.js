import 'dotenv/config';
import User from './src/models/user.model.js';
import Question from './src/models/question.model.js';
import connectDB from './src/config/db.js';

const questions = [
	{
		questionText: 'What does CSS stand for?',
		options: [
			'Cascading Style Sheets',
			'Creative Style Sheets',
			'Computer Style Sheets',
			'Colorful Style Sheets',
		],
		correctAnswer: 'Cascading Style Sheets',
	},
	{
		questionText: 'Which HTML tag is used to define an internal style sheet?',
		options: ['<script>', '<style>', '<css>', '<link>'],
		correctAnswer: '<style>',
	},
	{
		questionText: 'Which property is used to change the background color?',
		options: ['color', 'bgcolor', 'background-color', 'background'],
		correctAnswer: 'background-color',
	},
	{
		questionText:
			'What is the correct syntax for referring to an external script called "xxx.js"?',
		options: [
			'<script href="xxx.js">',
			'<script name="xxx.js">',
			'<script src="xxx.js">',
			'<script file="xxx.js">',
		],
		correctAnswer: '<script src="xxx.js">',
	},
	{
		questionText: 'How do you write "Hello World" in an alert box?',
		options: [
			'msg("Hello World");',
			'alertBox("Hello World");',
			'alert("Hello World");',
			'msgBox("Hello World");',
		],
		correctAnswer: 'alert("Hello World");',
	},
	{
		questionText: 'Which of the following is a JavaScript framework?',
		options: ['Laravel', 'Django', 'React', 'Sass'],
		correctAnswer: 'React',
	},
	{
		questionText: 'How do you create a function in JavaScript?',
		options: [
			'function:myFunction()',
			'function = myFunction()',
			'function myFunction()',
			'create myFunction()',
		],
		correctAnswer: 'function myFunction()',
	},
	{
		questionText: 'How to insert a comment that has more than one line?',
		options: [
			'//This comment has more than one line//',
			'<!--This comment has more than one line-->',
			'/*This comment has more than one line*/',
			'""This comment has more than one line""',
		],
		correctAnswer: '/*This comment has more than one line*/',
	},
	{
		questionText: 'What is the default port for an Express.js server?',
		options: ['8080', '5000', '3000', '8000'],
		correctAnswer: '3000',
	},
	{
		questionText:
			'Which hook is used to perform side effects in a React functional component?',
		options: ['useState', 'useEffect', 'useContext', 'useReducer'],
		correctAnswer: 'useEffect',
	},
	{
		questionText: 'What does "JSX" stand for?',
		options: [
			'JavaScript XML',
			'JavaScript Extension',
			'JSON Syntax Extension',
			'Java Syntax XML',
		],
		correctAnswer: 'JavaScript XML',
	},
	{
		questionText:
			'Which method in a React class component is used to render the UI?',
		options: ['renderUI()', 'componentDidMount()', 'render()', 'paint()'],
		correctAnswer: 'render()',
	},
	{
		questionText: 'In Node.js, what is the purpose of the `require` function?',
		options: [
			'To include external modules',
			'To create a new file',
			'To start the server',
			'To handle HTTP requests',
		],
		correctAnswer: 'To include external modules',
	},
	{
		questionText: 'What is the `package.json` file used for?',
		options: [
			'To store frontend assets',
			'To define project dependencies and scripts',
			'To write server-side logic',
			'To configure the database',
		],
		correctAnswer: 'To define project dependencies and scripts',
	},
	{
		questionText: 'Which of the following is NOT a valid CSS selector?',
		options: ['#id', '.class', '<p>', '@media'],
		correctAnswer: '<p>',
	},
];

const importData = async () => {
	await connectDB();
	try {
		await Question.deleteMany();
		await User.deleteMany();

		await Question.insertMany(questions);

		console.log('Data Imported!');
		process.exit();
	} catch (error) {
		console.error(`${error}`);
		process.exit(1);
	}
};

const destroyData = async () => {
	await connectDB();
	try {
		await Question.deleteMany();
		await User.deleteMany();

		console.log('Data Destroyed!');
		process.exit();
	} catch (error) {
		console.error(`${error}`);
		process.exit(1);
	}
};

if (process.argv[2] === '-d') {
	destroyData();
} else {
	importData();
}
