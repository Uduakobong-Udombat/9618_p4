export interface TopicCfg {
  icon: string
  summary: string
  explanation: string // Markdown
  workedExampleSetup: string // markdown description of the worked example
  workedExampleCode: string  // Python code shown as the worked answer
  guidedSteps: GuidedStep[]
  constructHints: ConstructHint[]
}

export interface GuidedStep {
  prompt: string       // What to ask the student
  hint: string         // Hint if they're stuck
  solution: string     // Model solution line(s)
  construct?: string   // e.g. "for loop", "if statement"
}

export interface ConstructHint {
  construct: string
  description: string
  skeleton: string
}

export const topicConfig: Record<string, TopicCfg> = {
  "Recursion": {
    icon: "🔄",
    summary: "Functions that call themselves, with a base case to stop.",
    explanation: `## Recursion

A **recursive function** is one that calls itself. Every recursive function needs:
1. **Base case** – the condition that stops the recursion
2. **Recursive case** – where the function calls itself with a simpler input

### Key rules for 9618
- You must identify the base case clearly
- The recursive call must move *towards* the base case
- Python uses the \`def\` keyword; recursive call is inside the function body
- Examiners award marks for: correct base case, correct recursive call, correct return value

### Pattern
\`\`\`python
def myFunction(param):
    if <base_case_condition>:   # base case
        return <base_value>
    else:
        return myFunction(<simpler_param>)  # recursive call
\`\`\``,
    workedExampleSetup: `**2021 November P41 Q1** — A recursive function calculates the factorial of a number.

Write a recursive Python function \`Factorial(n)\` that:
- Returns 1 when n is 0 (base case)
- Otherwise returns n × Factorial(n-1)`,
    workedExampleCode: `def Factorial(n):
    if n == 0:          # Base case: stop recursion
        return 1
    else:
        return n * Factorial(n - 1)  # Recursive call with n-1

# Test
print(Factorial(5))   # 120
print(Factorial(0))   # 1`,
    guidedSteps: [
      { prompt: "What keyword starts a function definition in Python?", hint: "It's a 3-letter keyword followed by the function name.", solution: "def", construct: "function definition" },
      { prompt: "Write the function header for Factorial that takes one parameter n.", hint: "def FunctionName(parameter):", solution: "def Factorial(n):", construct: "function header" },
      { prompt: "What condition should stop the recursion? (n equals what value?)", hint: "Factorial of 0 is defined as 1 — that's your base case.", solution: "if n == 0:", construct: "if statement" },
      { prompt: "What does the function return in the base case?", hint: "0! = 1", solution: "    return 1", construct: "return statement" },
      { prompt: "Write the recursive return statement (n × Factorial of what?)", hint: "Each call reduces n by 1 to move towards the base case.", solution: "    return n * Factorial(n - 1)", construct: "recursive call" },
    ],
    constructHints: [
      { construct: "if statement", description: "Used for the base case check", skeleton: "if <condition>:\n    return <value>" },
      { construct: "return statement", description: "Returns the recursive result", skeleton: "return n * Factorial(n - 1)" },
      { construct: "function definition", description: "def keyword + name + parameters", skeleton: "def FunctionName(param):\n    pass" },
    ]
  },

  "Searching - binary search": {
    icon: "🔍",
    summary: "Efficient search on sorted arrays by halving the search space each step.",
    explanation: `## Binary Search

Binary search finds a value in a **sorted** array by repeatedly halving the search range.

### Algorithm steps
1. Set \`low = 0\`, \`high = len(array) - 1\`
2. While \`low <= high\`:
   - Calculate \`mid = (low + high) // 2\`
   - If \`array[mid] == target\` → found, return mid
   - If \`array[mid] < target\` → search right: \`low = mid + 1\`
   - If \`array[mid] > target\` → search left: \`high = mid - 1\`
3. If loop ends without finding → return -1

### Key exam marks
- Correct initialisation of low and high
- Correct mid calculation (integer division)
- Correct update of low or high
- Correct return of index (not value)
- Return -1 if not found`,
    workedExampleSetup: `**2024 June P41 Q1(e)** — Write an iterative binary search function.

\`BinarySearch(DataToFind)\` should:
- Search the global array \`DataStored\`
- Return the **index** where found, or **-1** if not found`,
    workedExampleCode: `DataStored = []
NumberItems = 0

def BinarySearch(DataToFind):
    low = 0
    high = NumberItems - 1
    while low <= high:
        mid = (low + high) // 2
        if DataStored[mid] == DataToFind:
            return mid          # Found: return index
        elif DataStored[mid] < DataToFind:
            low = mid + 1       # Search right half
        else:
            high = mid - 1      # Search left half
    return -1                   # Not found`,
    guidedSteps: [
      { prompt: "What two variables track the search boundaries?", hint: "One for the lowest index, one for the highest.", solution: "low = 0\nhigh = NumberItems - 1", construct: "variable assignment" },
      { prompt: "What loop condition keeps the search going?", hint: "Continue while there's still a valid range to search.", solution: "while low <= high:", construct: "while loop" },
      { prompt: "How do you calculate the middle index? (use integer division)", hint: "Average of low and high, but use // not /", solution: "    mid = (low + high) // 2", construct: "mid calculation" },
      { prompt: "What do you return if DataStored[mid] equals DataToFind?", hint: "The question asks for the index, not the value.", solution: "    if DataStored[mid] == DataToFind:\n        return mid", construct: "if statement" },
      { prompt: "If target is greater than mid value, which boundary moves?", hint: "Target is in the right half — move low up.", solution: "    elif DataStored[mid] < DataToFind:\n        low = mid + 1", construct: "elif" },
      { prompt: "What's returned if the loop finishes without finding the target?", hint: "A conventional 'not found' sentinel value.", solution: "return -1", construct: "return statement" },
    ],
    constructHints: [
      { construct: "while loop", description: "Iterative search loop", skeleton: "while low <= high:\n    mid = (low + high) // 2" },
      { construct: "if/elif/else", description: "Three-way comparison at mid", skeleton: "if arr[mid] == target:\n    return mid\nelif arr[mid] < target:\n    low = mid + 1\nelse:\n    high = mid - 1" },
    ]
  },

  "Searching - linear/general": {
    icon: "🔎",
    summary: "Check each element in sequence until the target is found.",
    explanation: `## Linear Search

Linear search checks each element **one by one** until the target is found or the array is exhausted.

### Algorithm
\`\`\`python
def LinearSearch(array, target):
    for i in range(len(array)):
        if array[i] == target:
            return i    # Found at index i
    return -1           # Not found
\`\`\`

### Key exam marks
- Loop through **all** elements
- Correct comparison
- Return index (or -1 if not found)
- Works on **unsorted** arrays (unlike binary search)`,
    workedExampleSetup: `Write a function \`LinearSearch(DataStored, NumberItems, Target)\` that searches through the first NumberItems elements and returns the index if found, or -1 if not found.`,
    workedExampleCode: `def LinearSearch(DataStored, NumberItems, Target):
    for i in range(NumberItems):
        if DataStored[i] == Target:
            return i
    return -1`,
    guidedSteps: [
      { prompt: "What loop iterates through NumberItems elements?", hint: "Use range() with NumberItems as the limit.", solution: "for i in range(NumberItems):", construct: "for loop" },
      { prompt: "Write the comparison for each element.", hint: "Compare DataStored at index i with Target.", solution: "    if DataStored[i] == Target:", construct: "if statement" },
      { prompt: "What do you return when found?", hint: "Return the position, not the value.", solution: "        return i", construct: "return" },
      { prompt: "What do you return after the loop if nothing was found?", hint: "Conventional sentinel for 'not found'.", solution: "return -1", construct: "return -1" },
    ],
    constructHints: [
      { construct: "for loop", description: "Iterate through array", skeleton: "for i in range(NumberItems):\n    if DataStored[i] == Target:\n        return i" },
    ]
  },

  "Sorting - bubble sort": {
    icon: "🫧",
    summary: "Repeatedly swap adjacent elements until the array is sorted.",
    explanation: `## Bubble Sort

Bubble sort repeatedly steps through the array, compares adjacent elements, and swaps them if they're in the wrong order.

### Algorithm
\`\`\`python
def BubbleSort(arr, n):
    for i in range(n - 1):
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
\`\`\`

### Key marks
- Outer loop: n-1 passes
- Inner loop: reduces each pass (optimisation)
- Correct swap (Python tuple swap or temp variable)
- Ascending order: swap when arr[j] > arr[j+1]`,
    workedExampleSetup: `Write \`BubbleSort()\` that sorts the global array \`DataStored\` (containing \`NumberItems\` integers) into ascending order.`,
    workedExampleCode: `DataStored = []
NumberItems = 0

def BubbleSort():
    global DataStored
    for i in range(NumberItems - 1):
        for j in range(NumberItems - 1 - i):
            if DataStored[j] > DataStored[j + 1]:
                # Swap
                DataStored[j], DataStored[j + 1] = DataStored[j + 1], DataStored[j]`,
    guidedSteps: [
      { prompt: "How many outer loop passes does bubble sort need for n items?", hint: "After n-1 passes, all elements are in place.", solution: "for i in range(NumberItems - 1):", construct: "outer for loop" },
      { prompt: "The inner loop compares adjacent pairs. How far does it go on pass i?", hint: "Each pass the largest unsorted element moves to the end — so we need one fewer comparison each time.", solution: "    for j in range(NumberItems - 1 - i):", construct: "inner for loop" },
      { prompt: "Write the condition to swap elements.", hint: "We want ascending order, so swap if left > right.", solution: "        if DataStored[j] > DataStored[j + 1]:", construct: "if statement" },
      { prompt: "Write the Python swap in one line (tuple swap).", hint: "Python allows: a, b = b, a", solution: "            DataStored[j], DataStored[j + 1] = DataStored[j + 1], DataStored[j]", construct: "swap" },
    ],
    constructHints: [
      { construct: "nested for loop", description: "Outer pass × inner comparison", skeleton: "for i in range(n-1):\n    for j in range(n-1-i):\n        if arr[j] > arr[j+1]:\n            arr[j], arr[j+1] = arr[j+1], arr[j]" },
    ]
  },

  "Sorting - insertion sort": {
    icon: "📥",
    summary: "Build the sorted array one element at a time by inserting each into its correct position.",
    explanation: `## Insertion Sort

Insertion sort builds a sorted subarray from left to right. Each new element is inserted into its correct position within the already-sorted portion.

\`\`\`python
def InsertionSort(arr, n):
    for i in range(1, n):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
\`\`\`

### Key marks
- Start from index 1
- Store the key element
- Shift elements right while they're greater than key
- Insert key at the correct position`,
    workedExampleSetup: `Write \`InsertionSort()\` to sort global array \`DataStored\` (with \`NumberItems\` elements) into ascending order.`,
    workedExampleCode: `def InsertionSort():
    global DataStored
    for i in range(1, NumberItems):
        key = DataStored[i]
        j = i - 1
        while j >= 0 and DataStored[j] > key:
            DataStored[j + 1] = DataStored[j]
            j -= 1
        DataStored[j + 1] = key`,
    guidedSteps: [
      { prompt: "Insertion sort starts at which index?", hint: "The first element is trivially sorted; we start inserting from the second.", solution: "for i in range(1, NumberItems):", construct: "for loop" },
      { prompt: "What do we store before shifting elements?", hint: "The element we're about to insert — we'll overwrite it otherwise.", solution: "    key = DataStored[i]", construct: "key variable" },
      { prompt: "Write the while loop condition for shifting left.", hint: "Keep shifting while we haven't reached the start AND the element to the left is bigger.", solution: "    while j >= 0 and DataStored[j] > key:", construct: "while loop" },
      { prompt: "How do we shift an element one place right?", hint: "Copy DataStored[j] to DataStored[j+1], then move j left.", solution: "        DataStored[j + 1] = DataStored[j]\n        j -= 1", construct: "shift" },
      { prompt: "After the while loop, where do we place the key?", hint: "j has gone one too far left — the correct position is j+1.", solution: "    DataStored[j + 1] = key", construct: "insert" },
    ],
    constructHints: [
      { construct: "while loop", description: "Shifts sorted elements right", skeleton: "while j >= 0 and arr[j] > key:\n    arr[j+1] = arr[j]\n    j -= 1" },
    ]
  },

  "Sorting - custom/alphabetical": {
    icon: "🔤",
    summary: "Sort strings alphabetically or by custom criteria.",
    explanation: `## Custom / Alphabetical Sorting

In 9618 exams, you may be asked to sort strings alphabetically or sort by a custom key (e.g. second field of a record).

### String comparison in Python
- Python compares strings lexicographically: \`"apple" < "banana"\` is \`True\`
- Use the same bubble/insertion sort logic but compare strings instead of numbers

\`\`\`python
# Alphabetical bubble sort
for i in range(n - 1):
    for j in range(n - 1 - i):
        if arr[j] > arr[j + 1]:   # string comparison
            arr[j], arr[j + 1] = arr[j + 1], arr[j]
\`\`\``,
    workedExampleSetup: `Sort an array of strings alphabetically using bubble sort.`,
    workedExampleCode: `Names = []
NumNames = 0

def AlphaSort():
    global Names
    for i in range(NumNames - 1):
        for j in range(NumNames - 1 - i):
            if Names[j] > Names[j + 1]:
                Names[j], Names[j + 1] = Names[j + 1], Names[j]`,
    guidedSteps: [
      { prompt: "For string sorting, what comparison operator puts them in A→Z order?", hint: "Same as numbers — 'A' < 'B' in Python.", solution: "if Names[j] > Names[j + 1]:  # swap if out of order", construct: "comparison" },
    ],
    constructHints: [
      { construct: "string comparison", description: "Python compares strings lexicographically", skeleton: "if str1 > str2:  # str1 comes after str2 alphabetically" },
    ]
  },

  "File handling": {
    icon: "📂",
    summary: "Read from and write to text files using open(), read, and write operations.",
    explanation: `## File Handling

9618 exams frequently require reading from and writing to **text files**.

### Opening files
\`\`\`python
f = open("filename.txt", "r")   # read
f = open("filename.txt", "w")   # write (overwrites)
f = open("filename.txt", "a")   # append
\`\`\`

### Reading
\`\`\`python
line = f.readline()        # read one line (includes \\n)
line = line.strip()        # remove whitespace/newline
lines = f.readlines()      # list of all lines
\`\`\`

### Writing
\`\`\`python
f.write("Hello\\n")         # write string + newline
\`\`\`

### Always close
\`\`\`python
f.close()
\`\`\`

### Key exam marks
- Correct file open mode
- Correct read/write method
- Stripping newlines when reading
- Closing the file`,
    workedExampleSetup: `**2022 June P41 Q1** — Read integers from \`HighScore.txt\`, store in array, then write updated scores to \`NewHighScore.txt\`.`,
    workedExampleCode: `Scores = []

def LoadScores():
    global Scores
    f = open("HighScore.txt", "r")
    line = f.readline()
    while line != "":
        Scores.append(int(line.strip()))
        line = f.readline()
    f.close()

def SaveScores():
    f = open("NewHighScore.txt", "w")
    for score in Scores:
        f.write(str(score) + "\\n")
    f.close()`,
    guidedSteps: [
      { prompt: "What function opens a file for reading in Python?", hint: "open(filename, mode) — what mode string for reading?", solution: 'f = open("HighScore.txt", "r")', construct: "open()" },
      { prompt: "How do you read one line at a time in a loop?", hint: "readline() returns empty string at end of file.", solution: 'line = f.readline()\nwhile line != "":\n    # process line\n    line = f.readline()', construct: "readline loop" },
      { prompt: "How do you remove the newline character from a line?", hint: "A string method that removes leading/trailing whitespace.", solution: "line.strip()", construct: "strip()" },
      { prompt: "How do you open a file for writing and write a line?", hint: "Mode 'w' — and remember to add newline character yourself.", solution: 'f = open("output.txt", "w")\nf.write(str(value) + "\\n")', construct: "write()" },
      { prompt: "What must you always do after finishing with a file?", hint: "Prevents data loss and resource leaks.", solution: "f.close()", construct: "close()" },
    ],
    constructHints: [
      { construct: "read loop", description: "Read until empty string", skeleton: 'line = f.readline()\nwhile line != "":\n    data = line.strip()\n    line = f.readline()' },
      { construct: "write loop", description: "Write each item with newline", skeleton: 'for item in items:\n    f.write(str(item) + "\\n")' },
    ]
  },

  "Exception handling": {
    icon: "⚠️",
    summary: "Handle runtime errors gracefully using try/except blocks.",
    explanation: `## Exception Handling

Exception handling prevents programs from crashing when errors occur.

### Syntax
\`\`\`python
try:
    # code that might fail
    value = int(input("Enter number: "))
except ValueError:
    print("Invalid input!")
except:
    print("An error occurred")
\`\`\`

### Common exceptions in 9618
- \`ValueError\` — invalid conversion (e.g. int("abc"))
- \`FileNotFoundError\` — file doesn't exist
- \`IndexError\` — array index out of range
- \`ZeroDivisionError\` — division by zero

### Key marks
- Correct \`try\` block around risky code
- Appropriate \`except\` clause
- Meaningful error handling (message or default value)`,
    workedExampleSetup: `Write a function that reads an integer from the user, handling invalid input with try/except.`,
    workedExampleCode: `def GetValidInt(prompt):
    while True:
        try:
            value = int(input(prompt))
            return value
        except ValueError:
            print("Invalid input. Please enter a whole number.")

# Usage
num = GetValidInt("Enter a number: ")
print("You entered:", num)`,
    guidedSteps: [
      { prompt: "What keyword starts the block of code that might raise an exception?", hint: "It's a 3-letter keyword.", solution: "try:", construct: "try" },
      { prompt: "What keyword catches a specific error type?", hint: "Follows the try block.", solution: "except ValueError:", construct: "except" },
      { prompt: "Write a try/except that converts a string to int safely.", hint: "Catch ValueError if the string isn't a number.", solution: "try:\n    n = int(input(\"Enter: \"))\nexcept ValueError:\n    print(\"Not a number!\")", construct: "try/except" },
    ],
    constructHints: [
      { construct: "try/except", description: "Wrap risky code", skeleton: "try:\n    # risky code\nexcept ValueError:\n    print(\"Error message\")" },
    ]
  },

  "String processing": {
    icon: "🔡",
    summary: "Manipulate strings using slicing, methods, and character operations.",
    explanation: `## String Processing

Python has rich string operations tested in 9618.

### Key operations
\`\`\`python
s = "Hello"
len(s)           # 5
s[0]             # 'H'  — indexing
s[1:3]           # 'el' — slicing
s.upper()        # 'HELLO'
s.lower()        # 'hello'
s.strip()        # remove whitespace
s.split(",")     # split into list
",".join(lst)    # join list into string
s.find("ll")     # 2  — index of substring
s.replace("l","r")  # 'Herro'
ord("A")         # 65  — ASCII code
chr(65)          # 'A' — from ASCII
\`\`\``,
    workedExampleSetup: `Write a function that takes a string and returns it reversed, with each character's case toggled.`,
    workedExampleCode: `def ProcessString(s):
    result = ""
    for i in range(len(s) - 1, -1, -1):
        ch = s[i]
        if ch.isupper():
            result += ch.lower()
        elif ch.islower():
            result += ch.upper()
        else:
            result += ch
    return result

print(ProcessString("Hello"))  # OLLEh`,
    guidedSteps: [
      { prompt: "How do you find the length of a string s?", hint: "Built-in function.", solution: "len(s)", construct: "len()" },
      { prompt: "How do you access character at index i?", hint: "Square bracket notation.", solution: "s[i]", construct: "indexing" },
      { prompt: "How do you iterate through a string backwards?", hint: "range(start, stop, step) — use a negative step.", solution: "for i in range(len(s) - 1, -1, -1):", construct: "reverse loop" },
      { prompt: "How do you check if a character is uppercase?", hint: "String method that returns True/False.", solution: "ch.isupper()", construct: "isupper()" },
    ],
    constructHints: [
      { construct: "string loop", description: "Process each character", skeleton: "for i in range(len(s)):\n    ch = s[i]\n    # process ch" },
      { construct: "string build", description: "Build result string", skeleton: "result = \"\"\nfor ch in s:\n    result += ch" },
    ]
  },

  "Array processing": {
    icon: "📊",
    summary: "Traverse, search, accumulate and manipulate 1D arrays.",
    explanation: `## Array Processing

In Python, arrays are represented as **lists**. 9618 exams test a range of array operations.

### Common patterns
\`\`\`python
# Declare
arr = [0] * 10       # 10 zeros
arr = []             # empty list

# Access
arr[i]               # element at index i

# Traverse
for i in range(len(arr)):
    print(arr[i])

# Append
arr.append(value)

# Sum / count / find max
total = 0
for x in arr:
    total += x
\`\`\``,
    workedExampleSetup: `Write a function that finds the maximum value and its index in array DataStored (with NumberItems elements).`,
    workedExampleCode: `DataStored = []
NumberItems = 0

def FindMax():
    maxVal = DataStored[0]
    maxIdx = 0
    for i in range(1, NumberItems):
        if DataStored[i] > maxVal:
            maxVal = DataStored[i]
            maxIdx = i
    return maxVal, maxIdx`,
    guidedSteps: [
      { prompt: "How do you initialise a list of 20 zeros in Python?", hint: "Use the multiplication trick.", solution: "arr = [0] * 20", construct: "list init" },
      { prompt: "Write a for loop to traverse all NumberItems elements.", hint: "Use range() with NumberItems.", solution: "for i in range(NumberItems):", construct: "for loop" },
      { prompt: "How do you add an element to the end of a list?", hint: "A list method.", solution: "arr.append(value)", construct: "append()" },
    ],
    constructHints: [
      { construct: "for loop", description: "Traverse array", skeleton: "for i in range(NumberItems):\n    # process DataStored[i]" },
    ]
  },

  "2D arrays": {
    icon: "🗂️",
    summary: "Work with two-dimensional arrays (lists of lists) for matrix-like data.",
    explanation: `## 2D Arrays

A 2D array is a list of lists in Python.

### Declaration
\`\`\`python
# 3 rows, 4 columns, all zeros
grid = [[0] * 4 for _ in range(3)]

# Access element at row r, column c
grid[r][c]
\`\`\`

### Traversal
\`\`\`python
for r in range(rows):
    for c in range(cols):
        print(grid[r][c])
\`\`\`

### Key marks
- Correct 2D indexing [row][col]
- Nested loops for full traversal
- Correct initialisation`,
    workedExampleSetup: `Declare a 10×3 2D array and write a function to fill each row with [ID, score, grade].`,
    workedExampleCode: `ROWS = 10
Data = [[0] * 3 for _ in range(ROWS)]

def FillData():
    for i in range(ROWS):
        Data[i][0] = int(input("ID: "))
        Data[i][1] = int(input("Score: "))
        Data[i][2] = int(input("Grade: "))`,
    guidedSteps: [
      { prompt: "How do you create a 5×3 2D list filled with zeros?", hint: "Use a list comprehension with range.", solution: "grid = [[0] * 3 for _ in range(5)]", construct: "2D list" },
      { prompt: "How do you access row 2, column 1?", hint: "Two sets of square brackets.", solution: "grid[2][1]", construct: "indexing" },
      { prompt: "Write nested loops to print every element.", hint: "Outer loop for rows, inner for columns.", solution: "for r in range(rows):\n    for c in range(cols):\n        print(grid[r][c])", construct: "nested loops" },
    ],
    constructHints: [
      { construct: "2D array init", description: "List of lists", skeleton: "grid = [[0] * cols for _ in range(rows)]" },
      { construct: "nested loop", description: "Traverse all elements", skeleton: "for r in range(rows):\n    for c in range(cols):\n        grid[r][c]" },
    ]
  },

  "Records": {
    icon: "📋",
    summary: "Store structured data with named fields using classes or dictionaries.",
    explanation: `## Records

In Python, records are typically implemented as **dictionaries** or **simple classes**.

### Dictionary approach
\`\`\`python
record = {"name": "Alice", "age": 20, "score": 95}
record["name"]   # access field
record["age"] = 21  # update field
\`\`\`

### Class approach (more common in 9618)
\`\`\`python
class Student:
    def __init__(self):
        self.name = ""
        self.age = 0
        self.score = 0
\`\`\`

### Array of records
\`\`\`python
students = [Student() for _ in range(30)]
students[0].name = "Alice"
\`\`\``,
    workedExampleSetup: `Define a record/class for a Card with fields: Suit (string), Value (integer). Create an array of 52 cards.`,
    workedExampleCode: `class Card:
    def __init__(self):
        self.Suit = ""
        self.Value = 0

Deck = [Card() for _ in range(52)]

def SetCard(index, suit, value):
    Deck[index].Suit = suit
    Deck[index].Value = value`,
    guidedSteps: [
      { prompt: "Define a class Card with no parameters in __init__.", hint: "class ClassName: then def __init__(self):", solution: "class Card:\n    def __init__(self):\n        self.Suit = \"\"\n        self.Value = 0", construct: "class" },
      { prompt: "How do you create an array of 10 Card objects?", hint: "List comprehension with Card() constructor.", solution: "cards = [Card() for _ in range(10)]", construct: "array of objects" },
    ],
    constructHints: [
      { construct: "class definition", description: "Record with fields", skeleton: "class RecordName:\n    def __init__(self):\n        self.field1 = \"\"\n        self.field2 = 0" },
    ]
  },

  "Stack": {
    icon: "📚",
    summary: "LIFO data structure with push, pop, and isEmpty operations.",
    explanation: `## Stack

A stack is a **Last In, First Out (LIFO)** data structure.

### Implementation (array-based)
\`\`\`python
Stack = [None] * 10
Top = -1
MaxSize = 10

def Push(item):
    global Top
    if Top < MaxSize - 1:
        Top += 1
        Stack[Top] = item

def Pop():
    global Top
    if Top >= 0:
        item = Stack[Top]
        Top -= 1
        return item
    return None

def IsEmpty():
    return Top == -1

def IsFull():
    return Top == MaxSize - 1
\`\`\`

### Key marks
- Correct Top initialisation (-1 for empty)
- Overflow check before Push
- Underflow check before Pop
- Correct Top increment/decrement`,
    workedExampleSetup: `**2022 June P42 Q1** — Implement a stack of up to 10 integers with Push, Pop, and IsEmpty.`,
    workedExampleCode: `Stack = [None] * 10
Top = -1
MaxSize = 10

def Push(item):
    global Top
    if IsFull():
        print("Stack overflow")
    else:
        Top += 1
        Stack[Top] = item

def Pop():
    global Top
    if IsEmpty():
        print("Stack underflow")
        return None
    else:
        item = Stack[Top]
        Top -= 1
        return item

def IsEmpty():
    return Top == -1

def IsFull():
    return Top == MaxSize - 1`,
    guidedSteps: [
      { prompt: "What value should Top be initialised to for an empty stack?", hint: "No elements means the pointer is below index 0.", solution: "Top = -1", construct: "initialisation" },
      { prompt: "Write the IsFull check.", hint: "Stack is full when Top points to the last valid index.", solution: "def IsFull():\n    return Top == MaxSize - 1", construct: "IsFull" },
      { prompt: "Write the Push operation (assume not full).", hint: "Increment Top first, then store the item.", solution: "Top += 1\nStack[Top] = item", construct: "push" },
      { prompt: "Write the Pop operation (assume not empty).", hint: "Read the item first, then decrement Top.", solution: "item = Stack[Top]\nTop -= 1\nreturn item", construct: "pop" },
    ],
    constructHints: [
      { construct: "push", description: "Add to top of stack", skeleton: "if Top < MaxSize - 1:\n    Top += 1\n    Stack[Top] = item" },
      { construct: "pop", description: "Remove from top", skeleton: "if Top >= 0:\n    item = Stack[Top]\n    Top -= 1\n    return item" },
    ]
  },

  "Queue - linear": {
    icon: "🚶",
    summary: "FIFO data structure with enqueue and dequeue at opposite ends.",
    explanation: `## Linear Queue

A queue is **First In, First Out (FIFO)**.

### Array-based implementation
\`\`\`python
Queue = [None] * 10
Head = 0   # front (dequeue here)
Tail = -1  # rear  (enqueue here)
Size = 0
MaxSize = 10

def Enqueue(item):
    global Tail, Size
    if Size < MaxSize:
        Tail += 1
        Queue[Tail] = item
        Size += 1

def Dequeue():
    global Head, Size
    if Size > 0:
        item = Queue[Head]
        Head += 1
        Size -= 1
        return item
\`\`\`

### Key marks
- Separate Head and Tail pointers
- Size or count variable
- Correct overflow/underflow checks`,
    workedExampleSetup: `Implement a linear queue storing up to 100 integers with Enqueue, Dequeue, and IsEmpty.`,
    workedExampleCode: `Queue = [None] * 100
Head = 0
Tail = -1
Size = 0
MaxSize = 100

def IsEmpty():
    return Size == 0

def IsFull():
    return Size == MaxSize

def Enqueue(item):
    global Tail, Size
    if IsFull():
        print("Queue full")
    else:
        Tail += 1
        Queue[Tail] = item
        Size += 1

def Dequeue():
    global Head, Size
    if IsEmpty():
        print("Queue empty")
        return None
    item = Queue[Head]
    Head += 1
    Size -= 1
    return item`,
    guidedSteps: [
      { prompt: "What are the two pointer variables for a linear queue?", hint: "One for where to remove, one for where to add.", solution: "Head = 0\nTail = -1", construct: "initialisation" },
      { prompt: "Write the Enqueue operation.", hint: "Increment Tail first, then store. Check not full.", solution: "Tail += 1\nQueue[Tail] = item\nSize += 1", construct: "enqueue" },
      { prompt: "Write the Dequeue operation.", hint: "Read from Head, then increment Head.", solution: "item = Queue[Head]\nHead += 1\nSize -= 1\nreturn item", construct: "dequeue" },
    ],
    constructHints: [
      { construct: "enqueue", description: "Add to rear", skeleton: "if Size < MaxSize:\n    Tail += 1\n    Queue[Tail] = item\n    Size += 1" },
      { construct: "dequeue", description: "Remove from front", skeleton: "if Size > 0:\n    item = Queue[Head]\n    Head += 1\n    Size -= 1\n    return item" },
    ]
  },

  "Queue - circular": {
    icon: "🔁",
    summary: "Queue using a circular array — rear wraps around to reuse freed space.",
    explanation: `## Circular Queue

A circular queue wraps the Tail/Head pointers around using **modulo arithmetic**, reusing freed space.

### Key difference from linear queue
\`\`\`python
Tail = (Tail + 1) % MaxSize   # wrap around
Head = (Head + 1) % MaxSize
\`\`\`

### Full implementation
\`\`\`python
Queue = [None] * 10
Head = 0
Tail = 9   # or MaxSize - 1
Size = 0
MaxSize = 10

def Enqueue(item):
    global Tail, Size
    if Size < MaxSize:
        Tail = (Tail + 1) % MaxSize
        Queue[Tail] = item
        Size += 1
\`\`\`

### Key marks
- Modulo wrap on both Head and Tail
- Correct initial Tail (MaxSize - 1 or -1 handled with mod)`,
    workedExampleSetup: `**2022 June P41 Q3** — Implement a circular queue of strings with MaxSize 5.`,
    workedExampleCode: `MaxSize = 5
Queue = [None] * MaxSize
Head = 0
Tail = MaxSize - 1
Size = 0

def IsEmpty():
    return Size == 0

def IsFull():
    return Size == MaxSize

def Enqueue(item):
    global Tail, Size
    if IsFull():
        print("Queue full")
    else:
        Tail = (Tail + 1) % MaxSize
        Queue[Tail] = item
        Size += 1

def Dequeue():
    global Head, Size
    if IsEmpty():
        print("Queue empty")
        return None
    item = Queue[Head]
    Head = (Head + 1) % MaxSize
    Size -= 1
    return item`,
    guidedSteps: [
      { prompt: "What makes circular queue different from linear queue in the enqueue step?", hint: "The Tail pointer needs to wrap around to the beginning.", solution: "Tail = (Tail + 1) % MaxSize", construct: "modulo wrap" },
      { prompt: "Write the Dequeue including the circular Head update.", hint: "Same principle — Head wraps around.", solution: "item = Queue[Head]\nHead = (Head + 1) % MaxSize\nSize -= 1\nreturn item", construct: "dequeue" },
    ],
    constructHints: [
      { construct: "circular increment", description: "Wrap pointer around", skeleton: "pointer = (pointer + 1) % MaxSize" },
    ]
  },

  "Queue - priority/jobs": {
    icon: "⚡",
    summary: "Queue where elements are ordered by priority, not just arrival time.",
    explanation: `## Priority Queue

A priority queue processes elements in **priority order**, not arrival order. Higher priority items are dequeued first.

### Implementation in 9618
Usually implemented as a sorted array — when enqueueing, insert in priority order (like insertion sort).

\`\`\`python
# Insert in ascending priority order
def EnqueuePriority(item, priority):
    # Find correct position and shift items
    pos = Size
    while pos > 0 and Queue[pos-1][1] > priority:
        Queue[pos] = Queue[pos-1]
        pos -= 1
    Queue[pos] = (item, priority)
    Size += 1
\`\`\``,
    workedExampleSetup: `**2022 November P42 Q1** — Store jobs in priority order. Each job has a job number and priority (1=highest).`,
    workedExampleCode: `MaxSize = 20
Jobs = [[0, 0]] * MaxSize   # [jobNumber, priority]
Size = 0

def AddJob(jobNum, priority):
    global Size
    if Size >= MaxSize:
        print("Queue full")
        return
    pos = Size
    while pos > 0 and Jobs[pos-1][1] > priority:
        Jobs[pos] = Jobs[pos-1]
        pos -= 1
    Jobs[pos] = [jobNum, priority]
    Size += 1

def RemoveJob():
    global Size
    if Size == 0:
        return None
    job = Jobs[0]
    for i in range(Size - 1):
        Jobs[i] = Jobs[i + 1]
    Size -= 1
    return job`,
    guidedSteps: [
      { prompt: "How do you insert into a priority queue maintaining order?", hint: "Similar to insertion sort — shift elements to make room.", solution: "while pos > 0 and Jobs[pos-1][1] > priority:\n    Jobs[pos] = Jobs[pos-1]\n    pos -= 1", construct: "insertion" },
    ],
    constructHints: [
      { construct: "priority insert", description: "Insert in sorted order", skeleton: "pos = Size\nwhile pos > 0 and arr[pos-1].priority > newPriority:\n    arr[pos] = arr[pos-1]\n    pos -= 1\narr[pos] = newItem" },
    ]
  },

  "Linked list": {
    icon: "🔗",
    summary: "Linear data structure where each node points to the next.",
    explanation: `## Linked List

A linked list stores data in **nodes**, where each node contains data and a pointer (index) to the next node.

### Array-based implementation (9618 style)
\`\`\`python
Data = [None] * 10
Next = [-1] * 10   # -1 = no next node
Head = -1           # -1 = empty list
FreeList = 0        # next free slot
\`\`\`

### Insert at head
\`\`\`python
def InsertHead(value):
    global Head, FreeList
    node = FreeList
    FreeList = Next[FreeList]
    Data[node] = value
    Next[node] = Head
    Head = node
\`\`\`

### Traverse
\`\`\`python
current = Head
while current != -1:
    print(Data[current])
    current = Next[current]
\`\`\``,
    workedExampleSetup: `Implement a linked list with array-based nodes. Support InsertInOrder and Traverse.`,
    workedExampleCode: `MaxSize = 10
Data = [None] * MaxSize
Next = [-1] * MaxSize
Head = -1
FreeList = 0

# Initialise free list
for i in range(MaxSize - 1):
    Next[i] = i + 1
Next[MaxSize - 1] = -1

def InsertInOrder(value):
    global Head, FreeList
    node = FreeList
    FreeList = Next[FreeList]
    Data[node] = value
    
    # Find position
    if Head == -1 or Data[Head] >= value:
        Next[node] = Head
        Head = node
    else:
        current = Head
        while Next[current] != -1 and Data[Next[current]] < value:
            current = Next[current]
        Next[node] = Next[current]
        Next[current] = node

def Traverse():
    current = Head
    while current != -1:
        print(Data[current])
        current = Next[current]`,
    guidedSteps: [
      { prompt: "What value indicates 'no next node' in an array-based linked list?", hint: "A sentinel value outside the valid index range.", solution: "-1", construct: "null pointer" },
      { prompt: "Write the traversal loop from Head.", hint: "Follow Next pointers until reaching -1.", solution: "current = Head\nwhile current != -1:\n    print(Data[current])\n    current = Next[current]", construct: "traversal" },
    ],
    constructHints: [
      { construct: "traversal", description: "Walk the linked list", skeleton: "current = Head\nwhile current != -1:\n    # use Data[current]\n    current = Next[current]" },
    ]
  },

  "Binary tree": {
    icon: "🌳",
    summary: "Hierarchical tree with at most two children per node, stored in arrays.",
    explanation: `## Binary Tree

A binary tree has nodes where each node has at most **two children** (Left and Right).

### Array-based implementation (9618 style)
\`\`\`python
Data   = [None] * 20
Left   = [-1]   * 20   # -1 = no child
Right  = [-1]   * 20
Root   = -1
FreeNode = 0
\`\`\`

### Insert into ordered binary tree
\`\`\`python
def Insert(value):
    global Root, FreeNode
    node = FreeNode
    FreeNode += 1
    Data[node] = value
    Left[node] = Right[node] = -1
    
    if Root == -1:
        Root = node
        return
    
    current = Root
    while True:
        if value < Data[current]:
            if Left[current] == -1:
                Left[current] = node; break
            current = Left[current]
        else:
            if Right[current] == -1:
                Right[current] = node; break
            current = Right[current]
\`\`\`

### In-order traversal (gives sorted output)
\`\`\`python
def InOrder(node):
    if node == -1: return
    InOrder(Left[node])
    print(Data[node])
    InOrder(Right[node])
\`\`\``,
    workedExampleSetup: `**2021 November P41 Q3** — Implement an ordered binary tree with Insert and InOrder traversal.`,
    workedExampleCode: `MaxNodes = 20
Data  = [None] * MaxNodes
Left  = [-1]   * MaxNodes
Right = [-1]   * MaxNodes
Root  = -1
FreeNode = 0

def Insert(value):
    global Root, FreeNode
    node = FreeNode
    FreeNode += 1
    Data[node] = value
    Left[node] = -1
    Right[node] = -1
    
    if Root == -1:
        Root = node
        return
    
    current = Root
    while True:
        if value < Data[current]:
            if Left[current] == -1:
                Left[current] = node
                return
            current = Left[current]
        else:
            if Right[current] == -1:
                Right[current] = node
                return
            current = Right[current]

def InOrder(node):
    if node == -1:
        return
    InOrder(Left[node])
    print(Data[node])
    InOrder(Right[node])`,
    guidedSteps: [
      { prompt: "What value means 'no child' in the Left/Right arrays?", hint: "A sentinel value outside valid indices.", solution: "-1", construct: "null" },
      { prompt: "Write the condition to go left during insertion.", hint: "If value is smaller, it belongs in the left subtree.", solution: "if value < Data[current]:\n    if Left[current] == -1:\n        Left[current] = node\n    else:\n        current = Left[current]", construct: "go left" },
      { prompt: "Write the recursive in-order traversal.", hint: "Left subtree, then current node, then right subtree.", solution: "def InOrder(node):\n    if node == -1:\n        return\n    InOrder(Left[node])\n    print(Data[node])\n    InOrder(Right[node])", construct: "recursion" },
    ],
    constructHints: [
      { construct: "insert", description: "Navigate to correct leaf", skeleton: "current = Root\nwhile True:\n    if value < Data[current]:\n        if Left[current] == -1:\n            Left[current] = node; break\n        current = Left[current]\n    else:\n        if Right[current] == -1:\n            Right[current] = node; break\n        current = Right[current]" },
      { construct: "in-order", description: "Left, root, right", skeleton: "def InOrder(node):\n    if node == -1: return\n    InOrder(Left[node])\n    print(Data[node])\n    InOrder(Right[node])" },
    ]
  },

  "Hash table": {
    icon: "#️⃣",
    summary: "Key-value store using a hash function to compute array indices.",
    explanation: `## Hash Table

A hash table maps **keys to values** using a hash function to compute the storage index.

### Simple hash function
\`\`\`python
def Hash(key, tableSize):
    return key % tableSize
\`\`\`

### Collision handling (linear probing)
\`\`\`python
def Insert(key, value):
    index = Hash(key, TableSize)
    while Table[index] is not None:
        index = (index + 1) % TableSize
    Table[index] = (key, value)
\`\`\`

### Search
\`\`\`python
def Search(key):
    index = Hash(key, TableSize)
    while Table[index] is not None:
        if Table[index][0] == key:
            return Table[index][1]
        index = (index + 1) % TableSize
    return None
\`\`\``,
    workedExampleSetup: `Implement a hash table with integer keys, using modulo hashing and linear probing for collisions.`,
    workedExampleCode: `TableSize = 11
Table = [None] * TableSize

def Hash(key):
    return key % TableSize

def Insert(key, value):
    index = Hash(key)
    while Table[index] is not None:
        index = (index + 1) % TableSize
    Table[index] = (key, value)

def Search(key):
    index = Hash(key)
    start = index
    while Table[index] is not None:
        if Table[index][0] == key:
            return Table[index][1]
        index = (index + 1) % TableSize
        if index == start:
            break
    return None`,
    guidedSteps: [
      { prompt: "Write a hash function for integer keys in a table of size 11.", hint: "Use modulo to map to valid indices.", solution: "def Hash(key):\n    return key % TableSize", construct: "hash function" },
      { prompt: "How do you handle a collision using linear probing?", hint: "Try the next index, wrapping around.", solution: "index = (index + 1) % TableSize", construct: "linear probing" },
    ],
    constructHints: [
      { construct: "hash function", description: "Map key to index", skeleton: "def Hash(key):\n    return key % TableSize" },
      { construct: "linear probing", description: "Find next free slot", skeleton: "while Table[index] is not None:\n    index = (index + 1) % TableSize" },
    ]
  },

  "OOP / classes": {
    icon: "🏛️",
    summary: "Object-Oriented Programming: classes, objects, constructors, methods, inheritance.",
    explanation: `## OOP / Classes

9618 P4 regularly asks you to implement classes in Python.

### Class structure
\`\`\`python
class ClassName:
    def __init__(self, param1, param2):
        self.__attribute1 = param1   # private
        self.__attribute2 = param2
    
    def GetAttribute1(self):         # getter
        return self.__attribute1
    
    def SetAttribute1(self, value):  # setter
        self.__attribute1 = value
    
    def DoSomething(self):           # method
        pass
\`\`\`

### Inheritance
\`\`\`python
class Child(Parent):
    def __init__(self, param1, param2, extra):
        super().__init__(param1, param2)
        self.__extra = extra
\`\`\`

### Key marks
- Correct \`__init__\` with \`self\`
- Private attributes (double underscore)
- Getters/setters
- Correct \`super().__init__()\` in child class`,
    workedExampleSetup: `**2022 June P41 Q2** — Implement a class \`GameCharacter\` with attributes Name (string), Health (integer), Level (integer). Include constructor, getters, and a \`TakeDamage(amount)\` method.`,
    workedExampleCode: `class GameCharacter:
    def __init__(self, name, health, level):
        self.__Name = name
        self.__Health = health
        self.__Level = level
    
    def GetName(self):
        return self.__Name
    
    def GetHealth(self):
        return self.__Health
    
    def GetLevel(self):
        return self.__Level
    
    def SetHealth(self, health):
        self.__Health = health
    
    def TakeDamage(self, amount):
        self.__Health -= amount
        if self.__Health < 0:
            self.__Health = 0
    
    def DisplayInfo(self):
        print(f"Name: {self.__Name}, HP: {self.__Health}, Level: {self.__Level}")

# Usage
hero = GameCharacter("Hero", 100, 1)
hero.TakeDamage(30)
hero.DisplayInfo()`,
    guidedSteps: [
      { prompt: "Write the class header and __init__ method for GameCharacter.", hint: "class keyword, then def __init__(self, ...): with parameters.", solution: "class GameCharacter:\n    def __init__(self, name, health, level):", construct: "class definition" },
      { prompt: "How do you declare a private attribute in Python?", hint: "Use double underscores before the name.", solution: "self.__Name = name", construct: "private attribute" },
      { prompt: "Write a getter method for the Name attribute.", hint: "def GetName(self): return self.__Name", solution: "def GetName(self):\n    return self.__Name", construct: "getter" },
      { prompt: "Write a method TakeDamage(amount) that reduces health but not below 0.", hint: "Subtract amount, then check if below 0.", solution: "def TakeDamage(self, amount):\n    self.__Health -= amount\n    if self.__Health < 0:\n        self.__Health = 0", construct: "method" },
    ],
    constructHints: [
      { construct: "class + init", description: "Basic class structure", skeleton: "class MyClass:\n    def __init__(self, param):\n        self.__param = param" },
      { construct: "getter/setter", description: "Property access methods", skeleton: "def GetParam(self):\n    return self.__param\ndef SetParam(self, val):\n    self.__param = val" },
      { construct: "inheritance", description: "Child class", skeleton: "class Child(Parent):\n    def __init__(self, p1, extra):\n        super().__init__(p1)\n        self.__extra = extra" },
    ]
  },

  "Data validation": {
    icon: "✅",
    summary: "Ensure user input meets required constraints before processing.",
    explanation: `## Data Validation

Validation ensures input data meets expected criteria before it's processed.

### Common validation patterns
\`\`\`python
# Range check
while True:
    val = int(input("Enter (1-10): "))
    if 1 <= val <= 10:
        break
    print("Out of range!")

# Type check with exception
while True:
    try:
        val = int(input("Enter integer: "))
        break
    except ValueError:
        print("Not an integer!")

# Presence check
while True:
    name = input("Enter name: ")
    if name != "":
        break
    print("Name cannot be empty!")
\`\`\``,
    workedExampleSetup: `Write a function GetValidScore() that reads an integer between 0 and 100 inclusive, re-prompting on invalid input.`,
    workedExampleCode: `def GetValidScore():
    while True:
        try:
            score = int(input("Enter score (0-100): "))
            if 0 <= score <= 100:
                return score
            else:
                print("Score must be between 0 and 100.")
        except ValueError:
            print("Please enter a whole number.")`,
    guidedSteps: [
      { prompt: "What loop keeps asking until valid input is received?", hint: "Loop forever and break/return when valid.", solution: "while True:", construct: "while True" },
      { prompt: "Write the range check for 0-100.", hint: "Use <= operators for inclusive bounds.", solution: "if 0 <= score <= 100:", construct: "range check" },
    ],
    constructHints: [
      { construct: "validation loop", description: "Keep prompting until valid", skeleton: "while True:\n    val = int(input(\"Enter: \"))\n    if <valid_condition>:\n        return val\n    print(\"Invalid!\")" },
    ]
  },

  "Random numbers": {
    icon: "🎲",
    summary: "Generate random integers using Python's random module.",
    explanation: `## Random Numbers

\`\`\`python
import random

random.randint(1, 10)     # random int from 1 to 10 inclusive
random.random()            # float from 0.0 to 1.0
random.choice([1,2,3])     # random element from list
random.shuffle(myList)     # shuffle list in place
\`\`\`

### Key exam point
- Always \`import random\` at the top
- \`randint(a, b)\` includes **both** a and b`,
    workedExampleSetup: `Write code to fill an array with 20 unique random integers between 1 and 100.`,
    workedExampleCode: `import random

def FillRandom():
    numbers = []
    while len(numbers) < 20:
        n = random.randint(1, 100)
        if n not in numbers:
            numbers.append(n)
    return numbers`,
    guidedSteps: [
      { prompt: "What module do you import for random numbers?", hint: "It's a standard library module.", solution: "import random", construct: "import" },
      { prompt: "How do you generate a random integer from 1 to 100 inclusive?", hint: "randint includes both endpoints.", solution: "random.randint(1, 100)", construct: "randint" },
    ],
    constructHints: [
      { construct: "random int", description: "Random integer in range", skeleton: "import random\nn = random.randint(low, high)  # inclusive" },
    ]
  },

  "Simulation / modelling": {
    icon: "🎮",
    summary: "Simulate real-world systems using classes and state management.",
    explanation: `## Simulation / Modelling

Simulation questions ask you to model a system using classes and logic.

### Common pattern
- Define classes for entities (e.g. Player, Card, Character)
- Maintain state (e.g. health, position, score)
- Implement game logic as methods
- Use random numbers for unpredictable elements

### Key marks
- Correct class structure
- State updated correctly each turn/step
- Logic matches the scenario description`,
    workedExampleSetup: `Simulate a simple dice game: two players each roll a die, highest wins. Play 5 rounds.`,
    workedExampleCode: `import random

class Player:
    def __init__(self, name):
        self.__Name = name
        self.__Score = 0
    
    def GetName(self):
        return self.__Name
    
    def GetScore(self):
        return self.__Score
    
    def AddPoint(self):
        self.__Score += 1
    
    def RollDie(self):
        return random.randint(1, 6)

def PlayGame():
    p1 = Player("Player 1")
    p2 = Player("Player 2")
    
    for round_num in range(1, 6):
        r1 = p1.RollDie()
        r2 = p2.RollDie()
        print(f"Round {round_num}: {p1.GetName()} rolled {r1}, {p2.GetName()} rolled {r2}")
        if r1 > r2:
            p1.AddPoint()
            print(f"{p1.GetName()} wins this round!")
        elif r2 > r1:
            p2.AddPoint()
            print(f"{p2.GetName()} wins this round!")
        else:
            print("Draw!")
    
    print(f"Final: {p1.GetName()} {p1.GetScore()} - {p2.GetScore()} {p2.GetName()}")

PlayGame()`,
    guidedSteps: [
      { prompt: "What class would you define to represent a player in the game?", hint: "Think about what data each player needs.", solution: "class Player:\n    def __init__(self, name):\n        self.__Name = name\n        self.__Score = 0", construct: "class" },
    ],
    constructHints: [
      { construct: "game loop", description: "Run for N rounds", skeleton: "for round_num in range(1, N+1):\n    # play one round\n    # update scores" },
    ]
  }
}
