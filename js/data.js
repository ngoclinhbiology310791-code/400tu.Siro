// Dữ liệu học tiếng Anh cho Siro (7 tuổi) và Bul (4 tuổi), cùng hai chú gấu Milo và Cola.
// difficulty: 1 = Bul chơi ngay được, 2 = Bul gặp khi đã chắc mức 1 / Siro thường ngày, 3 = chủ yếu cho Siro.
// stories[].level và patterns[].level: 1 = hợp bé 4 tuổi, 2 = bé 7 tuổi.
// topics[].olderOnly: true nếu chủ đề không đủ từ mức 1 cho bé 4 tuổi (hiện chỉ 'time').
// emoji duy nhất trong toàn bộ dữ liệu (kể cả khi trộn chủ đề ôn tập); một số từ dùng hai emoji ghép khi không có emoji đơn đúng nghĩa.
(function(root){
  const DATA = {
  "topics": [
    {
      "id": "school",
      "title": "Trường học",
      "icon": "🎓",
      "olderOnly": false,
      "words": [
        {
          "id": "school-book",
          "en": "book",
          "display": "Book",
          "vi": "quyển sách",
          "emoji": "📖",
          "riddle": "What has many pages for you to read?",
          "riddleVi": "Vật gì có rất nhiều trang để con đọc?",
          "examples": [
            {
              "en": "I read a book.",
              "vi": "Con đọc sách."
            },
            {
              "en": "The book is blue.",
              "vi": "Cuốn sách màu xanh."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": [
              "b",
              "oo",
              "k"
            ]
          },
          "say": "book",
          "find": "Find the book.",
          "difficulty": 1
        },
        {
          "id": "school-pen",
          "en": "pen",
          "display": "Pen",
          "vi": "cây bút mực",
          "emoji": "🖊️",
          "riddle": "What do you use to write with ink?",
          "riddleVi": "Con dùng vật gì để viết bằng mực?",
          "examples": [
            {
              "en": "This is my pen.",
              "vi": "Đây là bút của con."
            },
            {
              "en": "I write with a pen.",
              "vi": "Con viết bằng bút."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": [
              "p",
              "e",
              "n"
            ]
          },
          "say": "pen",
          "find": "Find the pen.",
          "difficulty": 2
        },
        {
          "id": "school-pencil",
          "en": "pencil",
          "display": "Pencil",
          "vi": "cây bút chì",
          "emoji": "✏️",
          "riddle": "What can you write with and erase easily?",
          "riddleVi": "Vật gì con có thể viết và tẩy đi dễ dàng?",
          "examples": [
            {
              "en": "My pencil is long.",
              "vi": "Bút chì thật dài."
            },
            {
              "en": "I draw with it.",
              "vi": "Con vẽ bằng bút chì."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "pencil",
          "find": "Find the pencil.",
          "difficulty": 1
        },
        {
          "id": "school-ruler",
          "en": "ruler",
          "display": "Ruler",
          "vi": "cái thước kẻ",
          "emoji": "📏",
          "riddle": "What do you use to draw a straight line?",
          "riddleVi": "Con dùng vật gì để kẻ một đường thẳng?",
          "examples": [
            {
              "en": "The ruler is yellow.",
              "vi": "Cái thước màu vàng."
            },
            {
              "en": "I use a ruler.",
              "vi": "Con dùng thước kẻ."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "ruler",
          "find": "Find the ruler.",
          "difficulty": 2
        },
        {
          "id": "school-eraser",
          "en": "eraser",
          "display": "Eraser",
          "vi": "cục tẩy",
          "emoji": "✏️🧽",
          "riddle": "What helps you clean a pencil mistake?",
          "riddleVi": "Vật gì giúp con xóa sạch vết bút chì viết sai?",
          "examples": [
            {
              "en": "Give me the eraser.",
              "vi": "Đưa con cục tẩy."
            },
            {
              "en": "The eraser is soft.",
              "vi": "Cục tẩy thật mềm."
            }
          ],
          "phonics": {
            "initial": "e",
            "chunks": null
          },
          "say": "eraser",
          "find": "Find the eraser.",
          "difficulty": 2
        },
        {
          "id": "school-backpack",
          "en": "backpack",
          "display": "Backpack",
          "vi": "cái cặp sách",
          "emoji": "🎒",
          "riddle": "What do you carry on your back to school?",
          "riddleVi": "Con đeo vật gì trên lưng khi đi học?",
          "examples": [
            {
              "en": "My backpack is heavy.",
              "vi": "Cặp của con nặng."
            },
            {
              "en": "Open the backpack.",
              "vi": "Mở cặp sách ra nào."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "backpack",
          "find": "Find the backpack.",
          "difficulty": 1
        },
        {
          "id": "school-desk",
          "en": "desk",
          "display": "Desk",
          "vi": "bàn học",
          "emoji": "🪑📚",
          "riddle": "What do you put your books on when you sit in class?",
          "riddleVi": "Khi ngồi trong lớp, con để sách vở lên đâu?",
          "examples": [
            {
              "en": "I sit at my desk.",
              "vi": "Con ngồi ở bàn học."
            },
            {
              "en": "My desk is clean.",
              "vi": "Bàn học của con sạch sẽ."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": [
              "d",
              "e",
              "s",
              "k"
            ]
          },
          "say": "desk",
          "find": "Find the desk.",
          "difficulty": 2
        },
        {
          "id": "school-notebook",
          "en": "notebook",
          "display": "Notebook",
          "vi": "quyển vở",
          "emoji": "📓",
          "riddle": "Where do you write your lessons every day?",
          "riddleVi": "Con ghi chép bài học hằng ngày vào đâu?",
          "examples": [
            {
              "en": "Open your notebook.",
              "vi": "Mở vở ra nào."
            },
            {
              "en": "Write in the notebook.",
              "vi": "Viết vào vở nhé."
            }
          ],
          "phonics": {
            "initial": "n",
            "chunks": null
          },
          "say": "notebook",
          "find": "Find the notebook.",
          "difficulty": 2
        },
        {
          "id": "school-crayon",
          "en": "crayon",
          "display": "Crayon",
          "vi": "bút sáp màu",
          "emoji": "🖍️",
          "riddle": "What waxy stick do you use to color a picture?",
          "riddleVi": "Cây bút sáp gì con dùng để tô màu tranh?",
          "examples": [
            {
              "en": "Color with a crayon.",
              "vi": "Tô bằng bút sáp."
            },
            {
              "en": "I like red crayons.",
              "vi": "Con thích bút sáp đỏ."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "crayon",
          "find": "Find the crayon.",
          "difficulty": 1
        },
        {
          "id": "school-scissors",
          "en": "scissors",
          "display": "Scissors",
          "vi": "cái kéo",
          "emoji": "✂️",
          "riddle": "What sharp tool do you use to cut paper?",
          "riddleVi": "Dụng cụ sắc bén gì con dùng để cắt giấy?",
          "examples": [
            {
              "en": "I cut the paper with scissors.",
              "vi": "Con dùng kéo cắt giấy."
            },
            {
              "en": "Be careful with the scissors!",
              "vi": "Cẩn thận với cái kéo nhé!"
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "scissors",
          "find": "Find the scissors.",
          "difficulty": 1
        },
        {
          "id": "school-glue",
          "en": "glue",
          "display": "Glue",
          "vi": "hồ dán",
          "emoji": "🧴",
          "riddle": "What sticky thing helps you stick paper together?",
          "riddleVi": "Thứ gì dính dính giúp con dán các tờ giấy lại với nhau?",
          "examples": [
            {
              "en": "I use glue.",
              "vi": "Con dùng hồ dán."
            },
            {
              "en": "The glue is sticky.",
              "vi": "Hồ dán rất dính."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "glue",
          "find": "Find the glue.",
          "difficulty": 2
        },
        {
          "id": "school-paper",
          "en": "paper",
          "display": "Paper",
          "vi": "tờ giấy",
          "emoji": "📄",
          "riddle": "What white sheet do you draw or write on?",
          "riddleVi": "Tờ màu trắng gì con dùng để vẽ hoặc viết lên?",
          "examples": [
            {
              "en": "I draw on the paper.",
              "vi": "Con vẽ lên tờ giấy."
            },
            {
              "en": "The paper is white.",
              "vi": "Tờ giấy màu trắng."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "paper",
          "find": "Find the paper.",
          "difficulty": 1
        },
        {
          "id": "school-board",
          "en": "board",
          "display": "Board",
          "vi": "cái bảng",
          "emoji": "📋",
          "riddle": "Where does the teacher write in front of the class?",
          "riddleVi": "Cô giáo viết bài ở đâu, phía trước lớp?",
          "examples": [
            {
              "en": "Look at the board.",
              "vi": "Nhìn lên bảng."
            },
            {
              "en": "Clean the board.",
              "vi": "Lau bảng đi nhé."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "board",
          "find": "Find the board.",
          "difficulty": 3
        },
        {
          "id": "school-computer",
          "en": "computer",
          "display": "Computer",
          "vi": "máy tính",
          "emoji": "💻",
          "riddle": "What machine has a screen and a keyboard?",
          "riddleVi": "Chiếc máy gì có màn hình và bàn phím?",
          "examples": [
            {
              "en": "Please turn on the computer.",
              "vi": "Bật máy tính lên giúp con với."
            },
            {
              "en": "I play a game on the computer.",
              "vi": "Con chơi trò chơi trên máy tính."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "computer",
          "find": "Find the computer.",
          "difficulty": 1
        },
        {
          "id": "school-teacher",
          "en": "teacher",
          "display": "Teacher",
          "vi": "cô giáo",
          "emoji": "👩‍🏫",
          "riddle": "Who teaches you new things at school?",
          "riddleVi": "Ai là người dạy con những điều mới ở trường?",
          "examples": [
            {
              "en": "I love my teacher.",
              "vi": "Con yêu cô giáo."
            },
            {
              "en": "The teacher is kind.",
              "vi": "Cô giáo rất hiền."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "teacher",
          "find": "Find the teacher.",
          "difficulty": 1
        },
        {
          "id": "school-student",
          "en": "student",
          "display": "Student",
          "vi": "học sinh",
          "emoji": "🧑‍🎓",
          "riddle": "Who goes to school to learn?",
          "riddleVi": "Ai đi đến trường để học?",
          "examples": [
            {
              "en": "I am a student.",
              "vi": "Con là học sinh."
            },
            {
              "en": "Students are happy.",
              "vi": "Các bạn rất vui."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "student",
          "find": "Find the student.",
          "difficulty": 2
        },
        {
          "id": "school-classroom",
          "en": "classroom",
          "display": "Classroom",
          "vi": "phòng học",
          "emoji": "👩‍🏫🧑‍🎓",
          "riddle": "Which room do you learn in at school?",
          "riddleVi": "Ở trường, con học trong phòng nào?",
          "examples": [
            {
              "en": "Our classroom is big.",
              "vi": "Phòng học của chúng con rất rộng."
            },
            {
              "en": "We go into the classroom.",
              "vi": "Chúng con đi vào phòng học."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "classroom",
          "find": "Find the classroom.",
          "difficulty": 2
        },
        {
          "id": "school-map",
          "en": "map",
          "display": "Map",
          "vi": "tấm bản đồ",
          "emoji": "🗺️",
          "riddle": "What picture shows you where countries are?",
          "riddleVi": "Bức tranh gì chỉ cho con biết các quốc gia nằm ở đâu?",
          "examples": [
            {
              "en": "Look at the map.",
              "vi": "Nhìn vào bản đồ."
            },
            {
              "en": "Where is Vietnam?",
              "vi": "Việt Nam ở đâu?"
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": [
              "m",
              "a",
              "p"
            ]
          },
          "say": "map",
          "find": "Find the map.",
          "difficulty": 3
        },
        {
          "id": "school-paintbrush",
          "en": "paintbrush",
          "display": "Paintbrush",
          "vi": "cây cọ vẽ",
          "emoji": "🖌️",
          "riddle": "What tool do you dip in paint to make art?",
          "riddleVi": "Dụng cụ gì con nhúng vào màu nước để vẽ tranh?",
          "examples": [
            {
              "en": "I need a paintbrush.",
              "vi": "Con cần một cây cọ vẽ."
            },
            {
              "en": "I paint a star with the paintbrush.",
              "vi": "Con dùng cọ vẽ một ngôi sao."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "paintbrush",
          "find": "Find the paintbrush.",
          "difficulty": 2
        },
        {
          "id": "school-song",
          "en": "song",
          "display": "Song",
          "vi": "bài hát",
          "emoji": "🎶",
          "riddle": "What do you sing with your friends?",
          "riddleVi": "Con hát cái gì cùng các bạn?",
          "examples": [
            {
              "en": "I sing a song.",
              "vi": "Con hát một bài."
            },
            {
              "en": "This is my favorite song.",
              "vi": "Đây là bài hát con thích nhất."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "o",
              "ng"
            ]
          },
          "say": "song",
          "find": "Find the song.",
          "difficulty": 1
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: This is a / an... (Đây là...)",
          "level": 1,
          "examples": [
            {
              "en": "This is a book.",
              "vi": "Đây là một quyển sách.",
              "emoji": "📖"
            },
            {
              "en": "This is an eraser.",
              "vi": "Đây là một cục tẩy.",
              "emoji": "✏️🧽"
            }
          ]
        },
        {
          "title": "Mẫu 2: I have a... (Con có một...)",
          "level": 1,
          "examples": [
            {
              "en": "I have a pen.",
              "vi": "Con có một cây bút.",
              "emoji": "🖊️"
            },
            {
              "en": "I have a ruler.",
              "vi": "Con có một cái thước kẻ.",
              "emoji": "📏"
            }
          ]
        },
        {
          "title": "Mẫu 3: Look at the... (Hãy nhìn vào...)",
          "level": 1,
          "examples": [
            {
              "en": "Look at the board.",
              "vi": "Hãy nhìn vào cái bảng.",
              "emoji": "📋"
            },
            {
              "en": "Look at the map.",
              "vi": "Hãy nhìn vào bản đồ.",
              "emoji": "🗺️"
            }
          ]
        },
        {
          "title": "Mẫu 4: I use a... (Con dùng một...)",
          "level": 1,
          "examples": [
            {
              "en": "I use a pencil.",
              "vi": "Con dùng một cái bút chì.",
              "emoji": "✏️"
            },
            {
              "en": "I use a crayon.",
              "vi": "Con dùng một cái bút sáp.",
              "emoji": "🖍️"
            }
          ]
        },
        {
          "title": "Mẫu 5: It is a... (Nó là một...)",
          "level": 1,
          "examples": [
            {
              "en": "It is a big desk.",
              "vi": "Nó là một cái bàn học lớn.",
              "emoji": "🪑📚"
            },
            {
              "en": "It is a new backpack.",
              "vi": "Nó là một cái cặp sách mới.",
              "emoji": "🎒"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "Today is my first day at school. Siro puts a book and a pen in the backpack. Bul sits at the desk happily. The teacher smiles and says 'Welcome!'",
          "vi": "Hôm nay là ngày đầu tiên đi học. Siro để sách và bút vào cặp. Bul ngồi vào bàn học rất vui. Cô giáo mỉm cười và nói 'Chào mừng các con!'",
          "level": 2
        },
        {
          "en": "In the classroom, Siro opens the notebook and uses a pencil. Bul colors with a red crayon. The students are very happy together!",
          "vi": "Trong lớp học, Siro mở vở ra và dùng bút chì. Bul tô màu bằng bút sáp đỏ. Các bạn học sinh rất vui vẻ!",
          "level": 1
        },
        {
          "en": "We draw a big map on paper. Siro uses glue and scissors carefully. Bul draws a star with the paintbrush. Learning is so much fun!",
          "vi": "Chúng con vẽ một bản đồ lớn lên giấy. Siro dùng hồ và kéo cẩn thận. Bul vẽ ngôi sao bằng cọ vẽ. Học tập thật vui!",
          "level": 2
        },
        {
          "en": "Siro and Bul go to the library. They read books quietly. The teacher says the classroom is clean and bright. What a wonderful school day!",
          "vi": "Siro và Bul đến thư viện. Hai anh em đọc sách rất yên tĩnh. Cô giáo khen lớp học sạch sẽ và sáng sủa. Một ngày học tuyệt vời!",
          "level": 2
        },
        {
          "en": "At the end of the day, Siro waves goodbye to the teacher. Bul carries the backpack home. Tomorrow they will learn new words again!",
          "vi": "Cuối ngày, Siro vẫy tay chào cô giáo. Bul xách cặp về nhà. Ngày mai hai anh em sẽ học từ mới nữa!",
          "level": 1
        }
      ]
    },
    {
      "id": "family",
      "title": "Gia đình và nghề nghiệp",
      "icon": "👨‍👩‍👦",
      "olderOnly": false,
      "words": [
        {
          "id": "family-mother",
          "en": "mother",
          "display": "Mother",
          "vi": "mẹ",
          "emoji": "👩",
          "riddle": "Who is your mom? She loves you and takes care of you.",
          "riddleVi": "Ai là mẹ của con, người luôn yêu thương và chăm sóc con?",
          "examples": [
            {
              "en": "I love my mother.",
              "vi": "Con yêu mẹ."
            },
            {
              "en": "My mother is kind.",
              "vi": "Mẹ con rất hiền."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "mother",
          "find": "Find the mother.",
          "difficulty": 1
        },
        {
          "id": "family-father",
          "en": "father",
          "display": "Father",
          "vi": "bố",
          "emoji": "👨",
          "riddle": "Who is your dad? He loves you and takes care of you.",
          "riddleVi": "Ai là bố của con, người luôn yêu thương và chăm sóc con?",
          "examples": [
            {
              "en": "I love my father.",
              "vi": "Con yêu bố."
            },
            {
              "en": "My father is strong.",
              "vi": "Bố con rất khỏe."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "father",
          "find": "Find the father.",
          "difficulty": 1
        },
        {
          "id": "family-grandfather",
          "en": "grandfather",
          "display": "Grandfather",
          "vi": "ông",
          "emoji": "👴",
          "riddle": "Who is your father's or mother's dad?",
          "riddleVi": "Ai là bố của bố hoặc bố của mẹ con?",
          "examples": [
            {
              "en": "My grandfather is old and kind.",
              "vi": "Ông con đã già nhưng rất hiền."
            },
            {
              "en": "I love my grandfather.",
              "vi": "Con yêu ông."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "grandfather",
          "find": "Find the grandfather.",
          "difficulty": 1
        },
        {
          "id": "family-grandmother",
          "en": "grandmother",
          "display": "Grandmother",
          "vi": "bà",
          "emoji": "👵",
          "riddle": "Who is your father's or mother's mom?",
          "riddleVi": "Ai là mẹ của bố hoặc mẹ của mẹ con?",
          "examples": [
            {
              "en": "My grandmother cooks very well.",
              "vi": "Bà con nấu ăn rất ngon."
            },
            {
              "en": "I hug my grandmother.",
              "vi": "Con ôm bà."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "grandmother",
          "find": "Find the grandmother.",
          "difficulty": 1
        },
        {
          "id": "family-parents",
          "en": "parents",
          "display": "Parents",
          "vi": "bố mẹ",
          "emoji": "👫",
          "riddle": "Who are your mom and dad together?",
          "riddleVi": "Bố và mẹ gọi chung là gì?",
          "examples": [
            {
              "en": "I love my parents.",
              "vi": "Con yêu bố mẹ."
            },
            {
              "en": "They are happy.",
              "vi": "Bố mẹ rất vui."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "parents",
          "find": "Find the parents.",
          "difficulty": 2
        },
        {
          "id": "family-brother",
          "en": "brother",
          "display": "Brother",
          "vi": "anh hoặc em trai",
          "emoji": "👦",
          "riddle": "Who is a boy with the same mom and dad as you?",
          "riddleVi": "Ai là bạn trai có cùng bố mẹ với con?",
          "examples": [
            {
              "en": "He is my brother.",
              "vi": "Đó là anh con."
            },
            {
              "en": "My brother plays.",
              "vi": "Anh con đang chơi."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "brother",
          "find": "Find the brother.",
          "difficulty": 2
        },
        {
          "id": "family-sister",
          "en": "sister",
          "display": "Sister",
          "vi": "chị hoặc em gái",
          "emoji": "👧",
          "riddle": "Who is a girl with the same mom and dad as you?",
          "riddleVi": "Ai là bạn gái có cùng bố mẹ với con?",
          "examples": [
            {
              "en": "She is my sister.",
              "vi": "Đây là chị của con."
            },
            {
              "en": "My sister is cute.",
              "vi": "Chị con thật dễ thương."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "sister",
          "find": "Find the sister.",
          "difficulty": 2
        },
        {
          "id": "family-baby",
          "en": "baby",
          "display": "Baby",
          "vi": "em bé",
          "emoji": "👶",
          "riddle": "Who is the youngest and smallest child in a home?",
          "riddleVi": "Ai là em nhỏ tuổi nhất và bé nhất trong nhà?",
          "examples": [
            {
              "en": "The baby is small.",
              "vi": "Em bé thật nhỏ."
            },
            {
              "en": "The baby is sleeping.",
              "vi": "Em bé đang ngủ."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "baby",
          "find": "Find the baby.",
          "difficulty": 1
        },
        {
          "id": "family-uncle",
          "en": "uncle",
          "display": "Uncle",
          "vi": "chú",
          "emoji": "👨‍🦱",
          "riddle": "Who is the brother of your mom or dad?",
          "riddleVi": "Ai là anh hoặc em trai của bố mẹ con?",
          "examples": [
            {
              "en": "My uncle is tall.",
              "vi": "Chú con rất cao."
            },
            {
              "en": "My uncle drives a car.",
              "vi": "Chú con lái ô tô."
            }
          ],
          "phonics": {
            "initial": "u",
            "chunks": null
          },
          "say": "uncle",
          "find": "Find the uncle.",
          "difficulty": 3
        },
        {
          "id": "family-aunt",
          "en": "aunt",
          "display": "Aunt",
          "vi": "cô",
          "emoji": "👩‍🦰",
          "riddle": "Who is the sister of your mom or dad?",
          "riddleVi": "Ai là chị hoặc em gái của bố mẹ con?",
          "examples": [
            {
              "en": "My aunt is kind.",
              "vi": "Cô con rất hiền."
            },
            {
              "en": "My aunt makes a cake.",
              "vi": "Cô con làm bánh."
            }
          ],
          "phonics": {
            "initial": "a",
            "chunks": null
          },
          "say": "aunt",
          "find": "Find the aunt.",
          "difficulty": 3
        },
        {
          "id": "family-doctor",
          "en": "doctor",
          "display": "Doctor",
          "vi": "bác sĩ",
          "emoji": "🩺",
          "riddle": "Who helps sick people get well at the hospital?",
          "riddleVi": "Ai là người chữa bệnh cho người ốm ở bệnh viện?",
          "examples": [
            {
              "en": "The doctor helps sick people.",
              "vi": "Bác sĩ chữa bệnh cho mọi người."
            },
            {
              "en": "I go to the doctor.",
              "vi": "Con đi khám bác sĩ."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": null
          },
          "say": "doctor",
          "find": "Find the doctor.",
          "difficulty": 1
        },
        {
          "id": "family-police-officer",
          "en": "police officer",
          "display": "Police officer",
          "vi": "chú cảnh sát",
          "emoji": "👮",
          "riddle": "Who keeps the street safe and helps people?",
          "riddleVi": "Ai giữ an toàn trên đường phố và giúp đỡ mọi người?",
          "examples": [
            {
              "en": "The police officer is brave.",
              "vi": "Chú cảnh sát rất dũng cảm."
            },
            {
              "en": "Call the police if you need help.",
              "vi": "Hãy gọi cảnh sát khi con cần giúp đỡ."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "police officer",
          "find": "Find the police officer.",
          "difficulty": 2
        },
        {
          "id": "family-pilot",
          "en": "pilot",
          "display": "Pilot",
          "vi": "phi công",
          "emoji": "🧑‍✈️",
          "riddle": "Who flies an airplane high in the sky?",
          "riddleVi": "Ai là người lái máy bay bay cao trên bầu trời?",
          "examples": [
            {
              "en": "The pilot flies a plane.",
              "vi": "Phi công lái máy bay."
            },
            {
              "en": "He is a clever pilot.",
              "vi": "Chú ấy là một phi công giỏi."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "pilot",
          "find": "Find the pilot.",
          "difficulty": 2
        },
        {
          "id": "family-farmer",
          "en": "farmer",
          "display": "Farmer",
          "vi": "bác nông dân",
          "emoji": "🧑‍🌾",
          "riddle": "Who grows rice and vegetables on a farm?",
          "riddleVi": "Ai là người trồng lúa và rau củ trên cánh đồng?",
          "examples": [
            {
              "en": "The farmer works hard.",
              "vi": "Bác nông dân làm việc chăm chỉ."
            },
            {
              "en": "The farmer grows rice.",
              "vi": "Bác nông dân trồng lúa."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "farmer",
          "find": "Find the farmer.",
          "difficulty": 3
        },
        {
          "id": "family-singer",
          "en": "singer",
          "display": "Singer",
          "vi": "ca sĩ",
          "emoji": "🧑‍🎤",
          "riddle": "Who sings songs on a stage with a microphone?",
          "riddleVi": "Ai là người hát những bài hát trên sân khấu với micro?",
          "examples": [
            {
              "en": "The singer sings a song.",
              "vi": "Ca sĩ đang hát một bài."
            },
            {
              "en": "I like this singer.",
              "vi": "Con thích ca sĩ này."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "singer",
          "find": "Find the singer.",
          "difficulty": 2
        },
        {
          "id": "family-dentist",
          "en": "dentist",
          "display": "Dentist",
          "vi": "bác sĩ nha khoa",
          "emoji": "🦷🪥",
          "riddle": "Who checks and cleans your teeth?",
          "riddleVi": "Ai là người khám và làm sạch răng cho con?",
          "examples": [
            {
              "en": "The dentist checks my teeth.",
              "vi": "Bác sĩ nha khoa khám răng cho con."
            },
            {
              "en": "My dentist is kind.",
              "vi": "Bác sĩ nha khoa của con rất hiền."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": null
          },
          "say": "dentist",
          "find": "Find the dentist.",
          "difficulty": 3
        },
        {
          "id": "family-nurse",
          "en": "nurse",
          "display": "Nurse",
          "vi": "cô y tá",
          "emoji": "👩‍⚕️",
          "riddle": "Who helps the doctor take care of sick people?",
          "riddleVi": "Ai là người giúp bác sĩ chăm sóc người bệnh?",
          "examples": [
            {
              "en": "The nurse is nice.",
              "vi": "Cô y tá rất tốt bụng."
            },
            {
              "en": "The nurse helps the doctor.",
              "vi": "Cô y tá giúp bác sĩ."
            }
          ],
          "phonics": {
            "initial": "n",
            "chunks": null
          },
          "say": "nurse",
          "find": "Find the nurse.",
          "difficulty": 3
        },
        {
          "id": "family-builder",
          "en": "builder",
          "display": "Builder",
          "vi": "chú thợ xây",
          "emoji": "👷",
          "riddle": "Who wears a hard hat and builds houses?",
          "riddleVi": "Ai là người đội mũ bảo hộ và xây những ngôi nhà?",
          "examples": [
            {
              "en": "The builder is strong.",
              "vi": "Chú thợ xây rất khỏe."
            },
            {
              "en": "The builder builds a house.",
              "vi": "Chú thợ xây xây một ngôi nhà."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "builder",
          "find": "Find the builder.",
          "difficulty": 3
        },
        {
          "id": "family-chef",
          "en": "chef",
          "display": "Chef",
          "vi": "đầu bếp",
          "emoji": "🧑‍🍳",
          "riddle": "Who cooks delicious meals in a restaurant?",
          "riddleVi": "Ai là người nấu những món ăn ngon trong nhà hàng?",
          "examples": [
            {
              "en": "The chef cooks yummy food.",
              "vi": "Đầu bếp nấu món ăn ngon."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "chef",
          "find": "Find the chef.",
          "difficulty": 2
        },
        {
          "id": "family-vet",
          "en": "vet",
          "display": "Vet",
          "vi": "bác sĩ thú y",
          "emoji": "🧑‍⚕️🐶",
          "riddle": "Who is a special doctor for pets and animals?",
          "riddleVi": "Ai là bác sĩ đặc biệt khám chữa bệnh cho thú cưng và động vật?",
          "examples": [
            {
              "en": "The vet helps my cat.",
              "vi": "Bác sĩ thú y chữa bệnh cho mèo của con."
            },
            {
              "en": "We take the dog to the vet.",
              "vi": "Chúng con đưa chó đi khám."
            }
          ],
          "phonics": {
            "initial": "v",
            "chunks": null
          },
          "say": "vet",
          "find": "Find the vet.",
          "difficulty": 3
        },
        {
          "id": "family-family",
          "en": "family",
          "display": "Family",
          "vi": "gia đình",
          "emoji": "👨‍👩‍👧‍👦",
          "riddle": "What do you call all the people living and loving together at home?",
          "riddleVi": "Con gọi tất cả những người sống và yêu thương nhau trong một mái nhà là gì?",
          "examples": [
            {
              "en": "I love my family.",
              "vi": "Con yêu gia đình của con."
            },
            {
              "en": "We are a happy family.",
              "vi": "Chúng con là một gia đình hạnh phúc."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "family",
          "find": "Find the family.",
          "difficulty": 1
        },
        {
          "id": "family-friend",
          "en": "friend",
          "display": "Friend",
          "vi": "người bạn",
          "emoji": "🫂",
          "riddle": "Who do you play and share your toys with?",
          "riddleVi": "Con chơi và chia sẻ đồ chơi với ai?",
          "examples": [
            {
              "en": "She is my friend.",
              "vi": "Bạn ấy là bạn của con."
            },
            {
              "en": "I play with my friend.",
              "vi": "Con chơi với bạn."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "friend",
          "find": "Find the friend.",
          "difficulty": 1
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: This is my... (Đây là... của con)",
          "level": 1,
          "examples": [
            {
              "en": "This is my father.",
              "vi": "Đây là bố của con.",
              "emoji": "👨"
            },
            {
              "en": "This is my sister.",
              "vi": "Đây là chị của con.",
              "emoji": "👧"
            }
          ]
        },
        {
          "title": "Mẫu 2: He / She is a... (Ông/Bà ấy là một...)",
          "level": 1,
          "examples": [
            {
              "en": "He is a doctor.",
              "vi": "Ông ấy là một bác sĩ.",
              "emoji": "🩺"
            },
            {
              "en": "She is a singer.",
              "vi": "Cô ấy là một ca sĩ.",
              "emoji": "🧑‍🎤"
            }
          ]
        },
        {
          "title": "Mẫu 3: I love my... (Con yêu... của con)",
          "level": 1,
          "examples": [
            {
              "en": "I love my family.",
              "vi": "Con yêu gia đình của con.",
              "emoji": "👨‍👩‍👧‍👦"
            },
            {
              "en": "I love my grandmother.",
              "vi": "Con yêu bà của con.",
              "emoji": "👵"
            }
          ]
        },
        {
          "title": "Mẫu 4: I play with... (Con chơi cùng với...)",
          "level": 1,
          "examples": [
            {
              "en": "I play with the baby.",
              "vi": "Con chơi cùng với em bé.",
              "emoji": "👶"
            },
            {
              "en": "I play with my brother.",
              "vi": "Con chơi cùng với anh trai.",
              "emoji": "👦"
            }
          ]
        },
        {
          "title": "Mẫu 5: Where is...? (Ai đó ở đâu?)",
          "level": 2,
          "examples": [
            {
              "en": "Where is Grandfather?",
              "vi": "Ông đang ở đâu?",
              "emoji": "👴"
            },
            {
              "en": "Where is the pilot?",
              "vi": "Chú phi công ở đâu?",
              "emoji": "🧑‍✈️"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "This is my family. My parents are kind. We are a happy family in a big house. Siro loves Grandfather very much.",
          "vi": "Đây là gia đình con. Bố mẹ con rất tốt bụng. Chúng con là gia đình hạnh phúc trong ngôi nhà lớn. Siro rất yêu ông của mình.",
          "level": 1
        },
        {
          "en": "Siro and Bul meet a pilot and a builder. They also meet a kind nurse. Grown-ups have so many jobs!",
          "vi": "Siro và Bul gặp một phi công và một chú thợ xây. Hai anh em còn gặp một cô y tá tốt bụng. Người lớn có thật nhiều nghề!",
          "level": 2
        },
        {
          "en": "Siro wants to be a singer. Bul wants to be a pilot. We all love our family very much!",
          "vi": "Siro muốn làm ca sĩ. Bul muốn làm phi công. Cả nhà đều rất yêu gia đình của mình!",
          "level": 2
        },
        {
          "en": "Every Sunday, Siro and Bul visit Grandmother. She cooks delicious food. The whole family is happy together.",
          "vi": "Mỗi chủ nhật, Siro và Bul đến thăm bà. Bà nấu những món ăn ngon. Cả gia đình hạnh phúc bên nhau.",
          "level": 1
        },
        {
          "en": "Siro helps Mom in the kitchen. Bul plays with Milo and Cola. Dad reads a book. What a warm family!",
          "vi": "Siro giúp mẹ trong bếp. Bul chơi với gấu Milo và gấu Cola. Bố đọc sách. Một gia đình ấm áp biết bao!",
          "level": 1
        }
      ]
    },
    {
      "id": "body",
      "title": "Cơ thể và sức khỏe",
      "icon": "💪",
      "olderOnly": false,
      "words": [
        {
          "id": "body-eye",
          "en": "eye",
          "display": "Eye",
          "vi": "con mắt",
          "emoji": "👁️",
          "riddle": "What part of your face do you use to see?",
          "riddleVi": "Bộ phận nào trên khuôn mặt con dùng để nhìn?",
          "examples": [
            {
              "en": "I have two eyes.",
              "vi": "Con có hai mắt."
            },
            {
              "en": "Close your eyes.",
              "vi": "Hãy nhắm mắt lại."
            }
          ],
          "phonics": {
            "initial": "e",
            "chunks": null
          },
          "say": "eye",
          "find": "Find the eye.",
          "difficulty": 1
        },
        {
          "id": "body-ear",
          "en": "ear",
          "display": "Ear",
          "vi": "cái tai",
          "emoji": "👂",
          "riddle": "What part of your head do you use to hear sounds?",
          "riddleVi": "Bộ phận nào trên đầu con dùng để nghe âm thanh?",
          "examples": [
            {
              "en": "I listen with my ears.",
              "vi": "Con nghe bằng tai."
            },
            {
              "en": "I have two ears.",
              "vi": "Con có hai cái tai."
            }
          ],
          "phonics": {
            "initial": "e",
            "chunks": null
          },
          "say": "ear",
          "find": "Find the ear.",
          "difficulty": 1
        },
        {
          "id": "body-nose",
          "en": "nose",
          "display": "Nose",
          "vi": "cái mũi",
          "emoji": "👃",
          "riddle": "What part of your face do you use to smell flowers?",
          "riddleVi": "Bộ phận nào trên khuôn mặt con dùng để ngửi hương hoa?",
          "examples": [
            {
              "en": "Touch your nose!",
              "vi": "Chạm vào mũi nào!"
            },
            {
              "en": "I smell the flower with my nose.",
              "vi": "Con ngửi hoa bằng mũi."
            }
          ],
          "phonics": {
            "initial": "n",
            "chunks": [
              "n",
              "o",
              "s",
              "e"
            ]
          },
          "say": "nose",
          "find": "Find the nose.",
          "difficulty": 1
        },
        {
          "id": "body-mouth",
          "en": "mouth",
          "display": "Mouth",
          "vi": "cái miệng",
          "emoji": "👄",
          "riddle": "What do you open to eat food and talk?",
          "riddleVi": "Con mở bộ phận nào ra để ăn cơm và nói chuyện?",
          "examples": [
            {
              "en": "Open your mouth.",
              "vi": "Mở miệng ra nào."
            },
            {
              "en": "Eat with your mouth.",
              "vi": "Ăn bằng miệng nhé."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "mouth",
          "find": "Find the mouth.",
          "difficulty": 1
        },
        {
          "id": "body-hand",
          "en": "hand",
          "display": "Hand",
          "vi": "bàn tay",
          "emoji": "✋",
          "riddle": "What do you use to wave hello and hold a pen?",
          "riddleVi": "Con dùng bộ phận nào để vẫy chào và cầm bút?",
          "examples": [
            {
              "en": "Wash your hands.",
              "vi": "Rửa tay đi nào."
            },
            {
              "en": "Clap your hands.",
              "vi": "Vỗ tay nào con."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": [
              "h",
              "a",
              "n",
              "d"
            ]
          },
          "say": "hand",
          "find": "Find the hand.",
          "difficulty": 1
        },
        {
          "id": "body-foot",
          "en": "foot",
          "display": "Foot",
          "vi": "bàn chân",
          "emoji": "🦶",
          "riddle": "What part at the bottom of your leg goes inside a shoe?",
          "riddleVi": "Bộ phận nào ở cuối chân để xỏ vào trong giày?",
          "examples": [
            {
              "en": "I have two feet.",
              "vi": "Con có hai bàn chân."
            },
            {
              "en": "Stamp your foot.",
              "vi": "Dậm chân nào."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": [
              "f",
              "oo",
              "t"
            ]
          },
          "say": "foot",
          "find": "Find the foot.",
          "difficulty": 1
        },
        {
          "id": "body-hair",
          "en": "hair",
          "display": "Hair",
          "vi": "mái tóc",
          "emoji": "💇",
          "riddle": "What grows on top of your head that you comb?",
          "riddleVi": "Thứ gì mọc trên đỉnh đầu mà con dùng lược để chải?",
          "examples": [
            {
              "en": "My hair is short.",
              "vi": "Tóc con thật ngắn."
            },
            {
              "en": "Comb your hair.",
              "vi": "Chải tóc đi nào."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "hair",
          "find": "Find the hair.",
          "difficulty": 1
        },
        {
          "id": "body-tooth",
          "en": "tooth",
          "display": "Tooth",
          "vi": "cái răng",
          "emoji": "🦷",
          "riddle": "What white, hard thing in your mouth helps you chew?",
          "riddleVi": "Thứ cứng màu trắng nào trong miệng giúp con nhai?",
          "examples": [
            {
              "en": "I brush my teeth every day.",
              "vi": "Ngày nào con cũng đánh răng."
            },
            {
              "en": "This tooth is white.",
              "vi": "Cái răng này màu trắng."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": [
              "t",
              "oo",
              "th"
            ]
          },
          "say": "tooth",
          "find": "Find the tooth.",
          "difficulty": 1
        },
        {
          "id": "body-toe",
          "en": "toe",
          "display": "Toe",
          "vi": "ngón chân",
          "emoji": "👣",
          "riddle": "What tiny part is at the end of your foot?",
          "riddleVi": "Bộ phận nhỏ xíu nào nằm ở đầu bàn chân con?",
          "examples": [
            {
              "en": "Touch your toes!",
              "vi": "Chạm vào ngón chân nào!"
            },
            {
              "en": "I have ten toes.",
              "vi": "Con có mười ngón chân."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "toe",
          "find": "Find the toe.",
          "difficulty": 2
        },
        {
          "id": "body-shoulder",
          "en": "shoulder",
          "display": "Shoulder",
          "vi": "bờ vai",
          "emoji": "🤷",
          "riddle": "What part of your body is between your neck and arm?",
          "riddleVi": "Bộ phận nào trên cơ thể nằm giữa cổ và cánh tay?",
          "examples": [
            {
              "en": "Touch your shoulders!",
              "vi": "Chạm vào vai nào!"
            },
            {
              "en": "I have two shoulders.",
              "vi": "Con có hai bờ vai."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "shoulder",
          "find": "Find the shoulder.",
          "difficulty": 2
        },
        {
          "id": "body-arm",
          "en": "arm",
          "display": "Arm",
          "vi": "cánh tay",
          "emoji": "💪",
          "riddle": "What long part connects your shoulder to your hand?",
          "riddleVi": "Bộ phận dài nào nối từ vai đến bàn tay con?",
          "examples": [
            {
              "en": "Wave your arms!",
              "vi": "Vẫy cánh tay nào!"
            },
            {
              "en": "My arms are strong.",
              "vi": "Cánh tay của con rất khỏe."
            }
          ],
          "phonics": {
            "initial": "a",
            "chunks": null
          },
          "say": "arm",
          "find": "Find the arm.",
          "difficulty": 2
        },
        {
          "id": "body-knee",
          "en": "knee",
          "display": "Knee",
          "vi": "đầu gối",
          "emoji": "🦵",
          "riddle": "What part in the middle of your leg bends when you sit?",
          "riddleVi": "Bộ phận nào ở giữa chân gập lại khi con ngồi xuống?",
          "examples": [
            {
              "en": "Bend your knee.",
              "vi": "Gập đầu gối lại."
            },
            {
              "en": "My knee hurts.",
              "vi": "Đầu gối con bị đau."
            }
          ],
          "phonics": {
            "initial": "k",
            "chunks": null
          },
          "say": "knee",
          "find": "Find the knee.",
          "difficulty": 2
        },
        {
          "id": "body-lips",
          "en": "lips",
          "display": "Lips",
          "vi": "đôi môi",
          "emoji": "💋",
          "riddle": "What soft pink part around your mouth helps you smile?",
          "riddleVi": "Phần mềm màu hồng nào quanh miệng giúp con mỉm cười?",
          "examples": [
            {
              "en": "My lips are pink.",
              "vi": "Đôi môi của con màu hồng."
            },
            {
              "en": "I smile with my lips.",
              "vi": "Con mỉm cười."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": null
          },
          "say": "lips",
          "find": "Find the lips.",
          "difficulty": 2
        },
        {
          "id": "body-tongue",
          "en": "tongue",
          "display": "Tongue",
          "vi": "cái lưỡi",
          "emoji": "👅",
          "riddle": "What pink part inside your mouth helps you taste food?",
          "riddleVi": "Bộ phận màu hồng nào bên trong miệng giúp con nếm vị thức ăn?",
          "examples": [
            {
              "en": "Show me your tongue!",
              "vi": "Lè lưỡi ra nào!"
            },
            {
              "en": "My tongue is pink.",
              "vi": "Lưỡi của con màu hồng."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "tongue",
          "find": "Find the tongue.",
          "difficulty": 2
        },
        {
          "id": "body-soap",
          "en": "soap",
          "display": "Soap",
          "vi": "xà phòng",
          "emoji": "🧼",
          "riddle": "What bubbly thing do you use with water to wash your hands?",
          "riddleVi": "Thứ gì tạo nhiều bọt mà con dùng với nước để rửa tay?",
          "examples": [
            {
              "en": "I wash my hands with soap.",
              "vi": "Con rửa tay bằng xà phòng."
            },
            {
              "en": "The soap makes bubbles.",
              "vi": "Xà phòng tạo ra bong bóng."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "oa",
              "p"
            ]
          },
          "say": "soap",
          "find": "Find the soap.",
          "difficulty": 2
        },
        {
          "id": "body-toothbrush",
          "en": "toothbrush",
          "display": "Toothbrush",
          "vi": "bàn chải đánh răng",
          "emoji": "🪥",
          "riddle": "What small tool do you use to clean your teeth?",
          "riddleVi": "Dụng cụ nhỏ gì con dùng để chải sạch răng?",
          "examples": [
            {
              "en": "My toothbrush is red.",
              "vi": "Bàn chải đánh răng của con màu đỏ."
            },
            {
              "en": "I brush my teeth with a toothbrush.",
              "vi": "Con đánh răng bằng bàn chải."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "toothbrush",
          "find": "Find the toothbrush.",
          "difficulty": 2
        },
        {
          "id": "body-head",
          "en": "head",
          "display": "Head",
          "vi": "cái đầu",
          "emoji": "🗣️",
          "riddle": "What is at the top of your body, with your face on it?",
          "riddleVi": "Cái gì ở trên cùng cơ thể, có khuôn mặt của con?",
          "examples": [
            {
              "en": "Touch your head!",
              "vi": "Chạm vào đầu nào!"
            },
            {
              "en": "I nod my head.",
              "vi": "Con gật đầu."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "head",
          "find": "Find the head.",
          "difficulty": 1
        },
        {
          "id": "body-face",
          "en": "face",
          "display": "Face",
          "vi": "khuôn mặt",
          "emoji": "😀",
          "riddle": "Where are your eyes, nose and mouth?",
          "riddleVi": "Mắt, mũi và miệng của con ở đâu?",
          "examples": [
            {
              "en": "Wash your face!",
              "vi": "Rửa mặt nào!"
            },
            {
              "en": "I have a happy face.",
              "vi": "Con có khuôn mặt vui vẻ."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": [
              "f",
              "a",
              "c",
              "e"
            ]
          },
          "say": "face",
          "find": "Find the face.",
          "difficulty": 1
        },
        {
          "id": "body-finger",
          "en": "finger",
          "display": "Finger",
          "vi": "ngón tay",
          "emoji": "☝️",
          "riddle": "What are the five small parts on your hand?",
          "riddleVi": "Năm phần nhỏ trên bàn tay của con gọi là gì?",
          "examples": [
            {
              "en": "I have ten fingers.",
              "vi": "Con có mười ngón tay."
            },
            {
              "en": "Point with your finger!",
              "vi": "Chỉ bằng ngón tay nào!"
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "finger",
          "find": "Find the finger.",
          "difficulty": 2
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: I have... (Con có...)",
          "level": 1,
          "examples": [
            {
              "en": "I have two eyes.",
              "vi": "Con có hai mắt.",
              "emoji": "👁️"
            },
            {
              "en": "I have ten fingers.",
              "vi": "Con có mười ngón tay.",
              "emoji": "👐"
            }
          ]
        },
        {
          "title": "Mẫu 2: Touch your... (Chạm vào... của con)",
          "level": 1,
          "examples": [
            {
              "en": "Touch your nose.",
              "vi": "Chạm vào mũi nào.",
              "emoji": "👃"
            },
            {
              "en": "Touch your shoulder.",
              "vi": "Chạm vào vai nào.",
              "emoji": "🤷"
            }
          ]
        },
        {
          "title": "Mẫu 3: Wash your... (Hãy rửa...)",
          "level": 1,
          "examples": [
            {
              "en": "Wash your hands.",
              "vi": "Hãy rửa tay.",
              "emoji": "✋"
            },
            {
              "en": "Wash your face.",
              "vi": "Hãy rửa mặt.",
              "emoji": "🧼"
            }
          ]
        },
        {
          "title": "Mẫu 4: Brush your... (Hãy chải/đánh...)",
          "level": 1,
          "examples": [
            {
              "en": "Brush your teeth.",
              "vi": "Hãy đánh răng.",
              "emoji": "🦷"
            },
            {
              "en": "Brush your hair.",
              "vi": "Hãy chải tóc.",
              "emoji": "🪮"
            }
          ]
        },
        {
          "title": "Mẫu 5: I am... (Con thì...)",
          "level": 1,
          "examples": [
            {
              "en": "I am happy.",
              "vi": "Con vui.",
              "emoji": "😄"
            },
            {
              "en": "I am strong.",
              "vi": "Con mạnh mẽ.",
              "emoji": "💪"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "I have two eyes to see. I have two ears to hear. I have one nose to smell. My body is great!",
          "vi": "Con có hai mắt để nhìn. Con có hai tai để nghe. Con có một cái mũi để ngửi. Cơ thể con thật tuyệt vời!",
          "level": 1
        },
        {
          "en": "I wash my hands with soap. I brush my teeth with a toothbrush. I dry my face. I am clean!",
          "vi": "Con rửa tay với xà phòng. Con đánh răng với bàn chải. Con lau khô mặt. Con thật sạch sẽ!",
          "level": 1
        },
        {
          "en": "I eat healthy food. I run with my legs and wave my arms. I am strong and healthy.",
          "vi": "Con ăn thực phẩm bổ dưỡng. Con chạy bằng chân và vẫy đôi tay. Con là một cậu bé mạnh khỏe.",
          "level": 2
        }
      ]
    },
    {
      "id": "colors-nature",
      "title": "Màu sắc và thiên nhiên",
      "icon": "🌈",
      "olderOnly": false,
      "words": [
        {
          "id": "colors-nature-red",
          "en": "red",
          "display": "Red",
          "vi": "màu đỏ",
          "emoji": "🔴",
          "riddle": "What bright color is a strawberry or a fire truck?",
          "riddleVi": "Quả dâu tây hoặc xe cứu hỏa có màu rực rỡ gì?",
          "examples": [
            {
              "en": "The apple is red.",
              "vi": "Quả táo màu đỏ."
            },
            {
              "en": "I like red.",
              "vi": "Con thích màu đỏ."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": [
              "r",
              "e",
              "d"
            ]
          },
          "say": "red",
          "find": "Find the color red.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-blue",
          "en": "blue",
          "display": "Blue",
          "vi": "màu xanh dương",
          "emoji": "🔵",
          "riddle": "What color is the clear daytime sky and the deep ocean?",
          "riddleVi": "Bầu trời ban ngày trong xanh và đại dương sâu thẳm có màu gì?",
          "examples": [
            {
              "en": "The sky is blue.",
              "vi": "Bầu trời màu xanh dương."
            },
            {
              "en": "I see a blue bird.",
              "vi": "Con thấy một con chim xanh."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "blue",
          "find": "Find the color blue.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-yellow",
          "en": "yellow",
          "display": "Yellow",
          "vi": "màu vàng",
          "emoji": "🟡",
          "riddle": "What bright color is a banana or the shining sun?",
          "riddleVi": "Quả chuối chín hoặc mặt trời tỏa nắng có màu sáng gì?",
          "examples": [
            {
              "en": "The sun is yellow.",
              "vi": "Mặt trời màu vàng."
            },
            {
              "en": "This flower is yellow.",
              "vi": "Bông hoa này màu vàng."
            }
          ],
          "phonics": {
            "initial": "y",
            "chunks": null
          },
          "say": "yellow",
          "find": "Find the color yellow.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-green",
          "en": "green",
          "display": "Green",
          "vi": "màu xanh lá",
          "emoji": "🟢",
          "riddle": "What color is fresh grass and tree leaves?",
          "riddleVi": "Cỏ tươi và lá cây có màu gì?",
          "examples": [
            {
              "en": "The grass is green.",
              "vi": "Cỏ màu xanh lá."
            },
            {
              "en": "The leaves are green.",
              "vi": "Lá cây màu xanh."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": [
              "gr",
              "ee",
              "n"
            ]
          },
          "say": "green",
          "find": "Find the color green.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-orange",
          "en": "orange",
          "display": "Orange",
          "vi": "màu cam",
          "emoji": "🟠",
          "riddle": "What color is a carrot?",
          "riddleVi": "Củ cà rốt có màu gì?",
          "examples": [
            {
              "en": "The carrot is orange.",
              "vi": "Củ cà rốt màu cam."
            },
            {
              "en": "I like orange.",
              "vi": "Con thích màu cam."
            }
          ],
          "phonics": {
            "initial": "o",
            "chunks": null
          },
          "say": "orange",
          "find": "Find the color orange.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-pink",
          "en": "pink",
          "display": "Pink",
          "vi": "màu hồng",
          "emoji": "🩷",
          "riddle": "What soft color are a pig and a rose?",
          "riddleVi": "Con lợn và bông hoa hồng có màu dịu dàng gì?",
          "examples": [
            {
              "en": "This is a pink dress.",
              "vi": "Đây là cái váy hồng."
            },
            {
              "en": "I like pink.",
              "vi": "Con thích màu hồng."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": [
              "p",
              "i",
              "n",
              "k"
            ]
          },
          "say": "pink",
          "find": "Find the color pink.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-purple",
          "en": "purple",
          "display": "Purple",
          "vi": "màu tím",
          "emoji": "🟣",
          "riddle": "What color are grapes and eggplant?",
          "riddleVi": "Những quả nho và quả cà tím có màu gì?",
          "examples": [
            {
              "en": "The grapes are purple.",
              "vi": "Nho màu tím."
            },
            {
              "en": "I have a purple balloon.",
              "vi": "Con có một quả bóng bay tím."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "purple",
          "find": "Find the color purple.",
          "difficulty": 2
        },
        {
          "id": "colors-nature-brown",
          "en": "brown",
          "display": "Brown",
          "vi": "màu nâu",
          "emoji": "🟤",
          "riddle": "What color is chocolate and a grizzly bear?",
          "riddleVi": "Sô-cô-la và chú gấu xám có màu gì?",
          "examples": [
            {
              "en": "The bear is brown.",
              "vi": "Con gấu màu nâu."
            },
            {
              "en": "My shoes are brown.",
              "vi": "Giày của con màu nâu."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "brown",
          "find": "Find the color brown.",
          "difficulty": 2
        },
        {
          "id": "colors-nature-black",
          "en": "black",
          "display": "Black",
          "vi": "màu đen",
          "emoji": "⚫",
          "riddle": "What dark color is the night sky?",
          "riddleVi": "Bầu trời ban đêm có màu tối nào?",
          "examples": [
            {
              "en": "The dog is black.",
              "vi": "Con chó màu đen."
            },
            {
              "en": "The night sky is black.",
              "vi": "Bầu trời đêm tối đen."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": [
              "b",
              "l",
              "a",
              "ck"
            ]
          },
          "say": "black",
          "find": "Find the color black.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-white",
          "en": "white",
          "display": "White",
          "vi": "màu trắng",
          "emoji": "⚪",
          "riddle": "What pure bright color is fresh snow and milk?",
          "riddleVi": "Tuyết mới rơi và ly sữa có màu sáng tinh khôi nào?",
          "examples": [
            {
              "en": "The snow is white.",
              "vi": "Tuyết màu trắng."
            },
            {
              "en": "I see a white cloud.",
              "vi": "Con thấy một đám mây trắng."
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "white",
          "find": "Find the color white.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-sun",
          "en": "sun",
          "display": "Sun",
          "vi": "mặt trời",
          "emoji": "☀️",
          "riddle": "What bright hot star lights up our daytime?",
          "riddleVi": "Ngôi sao nóng rực nào chiếu sáng ban ngày cho chúng ta?",
          "examples": [
            {
              "en": "The sun is hot.",
              "vi": "Mặt trời thật nóng."
            },
            {
              "en": "The sun is bright.",
              "vi": "Mặt trời sáng rực."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "u",
              "n"
            ]
          },
          "say": "sun",
          "find": "Find the sun.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-moon",
          "en": "moon",
          "display": "Moon",
          "vi": "mặt trăng",
          "emoji": "🌙",
          "riddle": "What glowing round light shines in the night sky?",
          "riddleVi": "Vầng sáng tròn lung linh nào tỏa sáng trên bầu trời đêm?",
          "examples": [
            {
              "en": "Look at the moon!",
              "vi": "Nhìn mặt trăng kìa!"
            },
            {
              "en": "The moon is round.",
              "vi": "Mặt trăng hình tròn."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": [
              "m",
              "oo",
              "n"
            ]
          },
          "say": "moon",
          "find": "Find the moon.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-star",
          "en": "star",
          "display": "Star",
          "vi": "ngôi sao",
          "emoji": "⭐",
          "riddle": "What tiny twinkling light appears in thousands at night?",
          "riddleVi": "Những đốm sáng nhỏ xíu lấp lánh nào xuất hiện hàng nghìn vào ban đêm?",
          "examples": [
            {
              "en": "The star is bright.",
              "vi": "Ngôi sao sáng lấp lánh."
            },
            {
              "en": "I see many stars.",
              "vi": "Con thấy thật nhiều sao."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "star",
          "find": "Find the star.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-sky",
          "en": "sky",
          "display": "Sky",
          "vi": "bầu trời",
          "emoji": "🌤️",
          "riddle": "What big blue space do you see above you?",
          "riddleVi": "Khoảng rộng màu xanh nào con thấy phía trên đầu?",
          "examples": [
            {
              "en": "The sky is blue.",
              "vi": "Bầu trời màu xanh."
            },
            {
              "en": "Birds fly in the sky.",
              "vi": "Chim bay trên bầu trời."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "sky",
          "find": "Find the sky.",
          "difficulty": 2
        },
        {
          "id": "colors-nature-cloud",
          "en": "cloud",
          "display": "Cloud",
          "vi": "đám mây",
          "emoji": "☁️",
          "riddle": "What fluffy white shape floats high in the air?",
          "riddleVi": "Khối trắng bông xù nào trôi bồng bềnh trên không trung?",
          "examples": [
            {
              "en": "I see a white cloud.",
              "vi": "Con thấy một đám mây trắng."
            },
            {
              "en": "The cloud is soft and white.",
              "vi": "Đám mây trắng xốp."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "cloud",
          "find": "Find the cloud.",
          "difficulty": 2
        },
        {
          "id": "colors-nature-rain",
          "en": "rain",
          "display": "Rain",
          "vi": "cơn mưa",
          "emoji": "🌧️",
          "riddle": "What falls from dark clouds so you need an umbrella?",
          "riddleVi": "Thứ gì rơi xuống từ đám mây đen khiến con cần che ô?",
          "examples": [
            {
              "en": "I like the rain.",
              "vi": "Con thích mưa."
            },
            {
              "en": "The rain is cold.",
              "vi": "Mưa thật lạnh."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": [
              "r",
              "ai",
              "n"
            ]
          },
          "say": "rain",
          "find": "Find the rain.",
          "difficulty": 2
        },
        {
          "id": "colors-nature-rainbow",
          "en": "rainbow",
          "display": "Rainbow",
          "vi": "cầu vồng",
          "emoji": "🌈",
          "riddle": "What colorful band of seven colors appears after a storm?",
          "riddleVi": "Dải màu rực rỡ bảy sắc nào xuất hiện sau cơn mưa rào?",
          "examples": [
            {
              "en": "Look at the rainbow!",
              "vi": "Nhìn cầu vồng kìa!"
            },
            {
              "en": "The rainbow has many colors.",
              "vi": "Cầu vồng có nhiều màu."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "rainbow",
          "find": "Find the rainbow.",
          "difficulty": 1
        },
        {
          "id": "colors-nature-snow",
          "en": "snow",
          "display": "Snow",
          "vi": "tuyết",
          "emoji": "❄️",
          "riddle": "What cold white flakes fall in winter to make a snowman?",
          "riddleVi": "Những bông tuyết trắng lạnh giá nào rơi vào mùa đông để nặn người tuyết?",
          "examples": [
            {
              "en": "The snow is white.",
              "vi": "Tuyết màu trắng."
            },
            {
              "en": "I play in the snow.",
              "vi": "Con chơi dưới tuyết."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "snow",
          "find": "Find the snow.",
          "difficulty": 2
        },
        {
          "id": "colors-nature-rock",
          "en": "rock",
          "display": "Rock",
          "vi": "hòn đá",
          "emoji": "🪨",
          "riddle": "What hard heavy stone do you find on mountains?",
          "riddleVi": "Hòn đá cứng và nặng nào con thường thấy trên núi?",
          "examples": [
            {
              "en": "This is a big rock.",
              "vi": "Đây là một hòn đá lớn."
            },
            {
              "en": "The rock is heavy.",
              "vi": "Hòn đá thật nặng."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "rock",
          "find": "Find the rock.",
          "difficulty": 2
        },
        {
          "id": "colors-nature-sea",
          "en": "sea",
          "display": "Sea",
          "vi": "biển",
          "emoji": "🌊",
          "riddle": "What big blue water has waves and fish?",
          "riddleVi": "Vùng nước xanh rộng lớn nào có sóng và cá?",
          "examples": [
            {
              "en": "I swim in the sea.",
              "vi": "Con bơi dưới biển."
            },
            {
              "en": "The sea is blue.",
              "vi": "Biển màu xanh."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "ea"
            ]
          },
          "say": "sea",
          "find": "Find the sea.",
          "difficulty": 2
        },
        {
          "id": "colors-nature-wind",
          "en": "wind",
          "display": "Wind",
          "vi": "gió",
          "emoji": "💨",
          "riddle": "What moves the leaves and helps your kite fly?",
          "riddleVi": "Cái gì làm lá cây đung đưa và giúp diều bay lên?",
          "examples": [
            {
              "en": "The wind is strong today.",
              "vi": "Hôm nay gió mạnh."
            },
            {
              "en": "I feel the wind on my face.",
              "vi": "Con thấy gió thổi vào mặt."
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "wind",
          "find": "Find the wind.",
          "difficulty": 3
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: What color is it? (Nó màu gì?)",
          "level": 2,
          "examples": [
            {
              "en": "What color is the sun?",
              "vi": "Mặt trời màu gì?",
              "emoji": "☀️"
            },
            {
              "en": "It is yellow.",
              "vi": "Nó màu vàng.",
              "emoji": "🟡"
            }
          ]
        },
        {
          "title": "Mẫu 2: I see a ... (Con thấy một ...)",
          "level": 1,
          "examples": [
            {
              "en": "I see a red apple.",
              "vi": "Con thấy quả táo đỏ.",
              "emoji": "🍎"
            },
            {
              "en": "I see a blue bird.",
              "vi": "Con thấy con chim xanh.",
              "emoji": "🐦"
            }
          ]
        },
        {
          "title": "Mẫu 3: The ... is ... (Cái ... thì ...)",
          "level": 1,
          "examples": [
            {
              "en": "The sky is blue.",
              "vi": "Bầu trời màu xanh.",
              "emoji": "🌤️"
            },
            {
              "en": "The grass is green.",
              "vi": "Cỏ màu xanh lá.",
              "emoji": "🌿"
            }
          ]
        },
        {
          "title": "Mẫu 4: I like ... (Con thích màu ...)",
          "level": 1,
          "examples": [
            {
              "en": "I like pink.",
              "vi": "Con thích màu hồng.",
              "emoji": "🩷"
            },
            {
              "en": "I like purple grapes.",
              "vi": "Con thích nho tím.",
              "emoji": "🍇"
            }
          ]
        },
        {
          "title": "Mẫu 5: Look at the ... (Hãy nhìn ...)",
          "level": 1,
          "examples": [
            {
              "en": "Look at the rainbow.",
              "vi": "Hãy nhìn cầu vồng kìa.",
              "emoji": "🌈"
            },
            {
              "en": "Look at the moon.",
              "vi": "Hãy nhìn mặt trăng kìa.",
              "emoji": "🌙"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "Nature is colorful! The sun is yellow. The sky is blue. The grass is green. I see a red flower in the garden. I love colors!",
          "vi": "Thiên nhiên rực rỡ! Mặt trời màu vàng. Bầu trời màu xanh. Cỏ màu xanh lá. Con thấy một bông hoa đỏ trong vườn. Con yêu màu sắc!",
          "level": 1
        },
        {
          "en": "At night, the sky is black. I see the yellow moon and many bright stars. It is very beautiful. I go to sleep now.",
          "vi": "Vào ban đêm, bầu trời đen. Con thấy mặt trăng vàng và thật nhiều sao sáng. Cảnh tượng thật đẹp. Con đi ngủ đây.",
          "level": 1
        },
        {
          "en": "After the rain, I see a rainbow in the sky. It has many colors. I see a white cloud and a small bird. Happy day!",
          "vi": "Sau cơn mưa, con thấy cầu vồng trên trời. Nó có thật nhiều màu. Con thấy đám mây trắng và một chú chim nhỏ. Ngày vui!",
          "level": 2
        }
      ]
    },
    {
      "id": "numbers",
      "title": "Số đếm",
      "icon": "🔢",
      "olderOnly": false,
      "words": [
        {
          "id": "numbers-one",
          "en": "one",
          "display": "One",
          "vi": "số một",
          "emoji": "1️⃣",
          "riddle": "Which number comes right before two?",
          "riddleVi": "Số nào đứng ngay trước số hai?",
          "examples": [
            {
              "en": "I have one apple.",
              "vi": "Con có một quả táo."
            },
            {
              "en": "This is number one.",
              "vi": "Đây là số một."
            }
          ],
          "phonics": {
            "initial": "o",
            "chunks": null
          },
          "say": "one",
          "find": "Find the number one.",
          "difficulty": 1
        },
        {
          "id": "numbers-two",
          "en": "two",
          "display": "Two",
          "vi": "số hai",
          "emoji": "2️⃣",
          "riddle": "How many eyes or hands do you have?",
          "riddleVi": "Con có mấy con mắt hoặc mấy bàn tay?",
          "examples": [
            {
              "en": "I have two eyes.",
              "vi": "Con có hai bé gấu mắt."
            },
            {
              "en": "I have two hands.",
              "vi": "Con có hai bàn tay."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "two",
          "find": "Find the number two.",
          "difficulty": 1
        },
        {
          "id": "numbers-three",
          "en": "three",
          "display": "Three",
          "vi": "số ba",
          "emoji": "3️⃣",
          "riddle": "How many sides does a triangle have?",
          "riddleVi": "Một hình tam giác có mấy cạnh?",
          "examples": [
            {
              "en": "I see three birds.",
              "vi": "Con thấy ba con chim."
            },
            {
              "en": "There are three pigs.",
              "vi": "Có ba chú lợn."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "three",
          "find": "Find the number three.",
          "difficulty": 1
        },
        {
          "id": "numbers-four",
          "en": "four",
          "display": "Four",
          "vi": "số bốn",
          "emoji": "4️⃣",
          "riddle": "How many legs does a dog or a chair have?",
          "riddleVi": "Con chó hoặc cái ghế có mấy cái chân?",
          "examples": [
            {
              "en": "The dog has four legs.",
              "vi": "Con chó có bốn chân."
            },
            {
              "en": "I see four cars.",
              "vi": "Con thấy bốn chiếc ô tô."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "four",
          "find": "Find the number four.",
          "difficulty": 1
        },
        {
          "id": "numbers-five",
          "en": "five",
          "display": "Five",
          "vi": "số năm",
          "emoji": "5️⃣",
          "riddle": "How many fingers are on one hand?",
          "riddleVi": "Trên một bàn tay có mấy ngón tay?",
          "examples": [
            {
              "en": "I have five fingers on one hand.",
              "vi": "Một bàn tay của con có năm ngón."
            },
            {
              "en": "I see five stars.",
              "vi": "Con thấy năm ngôi sao."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": [
              "f",
              "i",
              "v",
              "e"
            ]
          },
          "say": "five",
          "find": "Find the number five.",
          "difficulty": 1
        },
        {
          "id": "numbers-six",
          "en": "six",
          "display": "Six",
          "vi": "số sáu",
          "emoji": "6️⃣",
          "riddle": "What number is three plus three?",
          "riddleVi": "Ba cộng ba bằng mấy?",
          "examples": [
            {
              "en": "There are six eggs.",
              "vi": "Có sáu quả trứng."
            },
            {
              "en": "This is number six.",
              "vi": "Đây là số sáu."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "i",
              "x"
            ]
          },
          "say": "six",
          "find": "Find the number six.",
          "difficulty": 2
        },
        {
          "id": "numbers-seven",
          "en": "seven",
          "display": "Seven",
          "vi": "số bảy",
          "emoji": "7️⃣",
          "riddle": "How many days are there in a week?",
          "riddleVi": "Một tuần có mấy ngày?",
          "examples": [
            {
              "en": "A week has seven days.",
              "vi": "Một tuần có bảy ngày."
            },
            {
              "en": "This is number seven.",
              "vi": "Đây là số bảy."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "seven",
          "find": "Find the number seven.",
          "difficulty": 2
        },
        {
          "id": "numbers-eight",
          "en": "eight",
          "display": "Eight",
          "vi": "số tám",
          "emoji": "8️⃣",
          "riddle": "How many arms does an octopus have?",
          "riddleVi": "Con bạch tuộc có mấy cánh tay?",
          "examples": [
            {
              "en": "The octopus has eight arms.",
              "vi": "Bạch tuộc có tám xúc tu."
            },
            {
              "en": "This is number eight.",
              "vi": "Đây là số tám."
            }
          ],
          "phonics": {
            "initial": "e",
            "chunks": null
          },
          "say": "eight",
          "find": "Find the number eight.",
          "difficulty": 2
        },
        {
          "id": "numbers-nine",
          "en": "nine",
          "display": "Nine",
          "vi": "số chín",
          "emoji": "9️⃣",
          "riddle": "Which number comes right before ten?",
          "riddleVi": "Số nào đứng ngay trước số mười?",
          "examples": [
            {
              "en": "I see nine balls.",
              "vi": "Con thấy chín quả bóng."
            },
            {
              "en": "This is number nine.",
              "vi": "Đây là số chín."
            }
          ],
          "phonics": {
            "initial": "n",
            "chunks": [
              "n",
              "i",
              "n",
              "e"
            ]
          },
          "say": "nine",
          "find": "Find the number nine.",
          "difficulty": 2
        },
        {
          "id": "numbers-ten",
          "en": "ten",
          "display": "Ten",
          "vi": "số mười",
          "emoji": "🔟",
          "riddle": "How many fingers do you have on both hands together?",
          "riddleVi": "Cả hai bàn tay của con cộng lại có bao nhiêu ngón?",
          "examples": [
            {
              "en": "I have ten toes.",
              "vi": "Con có mười ngón chân."
            },
            {
              "en": "Let's count to ten!",
              "vi": "Cùng đếm đến mười nào!"
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": [
              "t",
              "e",
              "n"
            ]
          },
          "say": "ten",
          "find": "Find the number ten.",
          "difficulty": 2
        },
        {
          "id": "numbers-count",
          "en": "count",
          "display": "Count",
          "vi": "đếm",
          "emoji": "🔢",
          "riddle": "What do you do when you say one, two, three?",
          "riddleVi": "Con đang làm gì khi đọc một, hai, ba?",
          "examples": [
            {
              "en": "Count the toys!",
              "vi": "Đếm đồ chơi nào!"
            },
            {
              "en": "I can count to ten.",
              "vi": "Con đếm được đến mười."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "count",
          "find": "Show me: count!",
          "difficulty": 2
        },
        {
          "id": "numbers-zero",
          "en": "zero",
          "display": "Zero",
          "vi": "số không",
          "emoji": "0️⃣",
          "riddle": "Which number means nothing at all?",
          "riddleVi": "Số nào có nghĩa là không có gì cả?",
          "examples": [
            {
              "en": "This is number zero.",
              "vi": "Đây là số không."
            },
            {
              "en": "I have zero candies.",
              "vi": "Con không còn cái kẹo nào."
            }
          ],
          "phonics": {
            "initial": "z",
            "chunks": null
          },
          "say": "zero",
          "find": "Find the number zero.",
          "difficulty": 2
        },
        {
          "id": "numbers-plus",
          "en": "plus",
          "display": "Plus",
          "vi": "cộng",
          "emoji": "➕",
          "riddle": "Which math sign do you use to add numbers together?",
          "riddleVi": "Dấu toán học nào con dùng để gộp các số lại với nhau?",
          "examples": [
            {
              "en": "One plus one is two.",
              "vi": "Một cộng một bằng hai."
            },
            {
              "en": "Two plus three is five.",
              "vi": "Hai cộng ba bằng năm."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "plus",
          "find": "Find the plus sign.",
          "difficulty": 3
        },
        {
          "id": "numbers-minus",
          "en": "minus",
          "display": "Minus",
          "vi": "trừ",
          "emoji": "➖",
          "riddle": "Which math sign do you use to take away numbers?",
          "riddleVi": "Dấu toán học nào con dùng để bớt đi các số?",
          "examples": [
            {
              "en": "Five minus two is three.",
              "vi": "Năm trừ hai bằng ba."
            },
            {
              "en": "Ten minus one is nine.",
              "vi": "Mười trừ một bằng chín."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "minus",
          "find": "Find the minus sign.",
          "difficulty": 3
        },
        {
          "id": "numbers-first",
          "en": "first",
          "display": "First",
          "vi": "đầu tiên",
          "emoji": "🥇",
          "riddle": "Which one wins the race and gets the gold medal?",
          "riddleVi": "Ai về đích trước tiên và được huy chương vàng?",
          "examples": [
            {
              "en": "I am first!",
              "vi": "Con về nhất rồi!"
            },
            {
              "en": "This is my first day at school.",
              "vi": "Hôm nay là ngày đầu tiên con đi học."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "first",
          "find": "Which one is first?",
          "difficulty": 3
        },
        {
          "id": "numbers-last",
          "en": "last",
          "display": "Last",
          "vi": "cuối cùng",
          "emoji": "🏁",
          "riddle": "Which one is at the very end of the line?",
          "riddleVi": "Cái nào nằm ở cuối cùng của hàng?",
          "examples": [
            {
              "en": "This is the last car.",
              "vi": "Đây là chiếc xe cuối cùng."
            },
            {
              "en": "I read the last page.",
              "vi": "Con đọc trang cuối cùng."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": null
          },
          "say": "last",
          "find": "Which one is last?",
          "difficulty": 3
        },
        {
          "id": "numbers-equal",
          "en": "equal",
          "display": "Equal",
          "vi": "bằng nhau",
          "emoji": "🟰",
          "riddle": "Which sign shows that two sides are the same?",
          "riddleVi": "Dấu nào cho thấy hai bên giống nhau?",
          "examples": [
            {
              "en": "Two plus two equals four.",
              "vi": "Hai cộng hai bằng bốn."
            },
            {
              "en": "The two sides are equal.",
              "vi": "Hai bên bằng nhau."
            }
          ],
          "phonics": {
            "initial": "e",
            "chunks": null
          },
          "say": "equal",
          "find": "Find the equal sign.",
          "difficulty": 3
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: How many ...? (Có bao nhiêu ...?)",
          "level": 2,
          "examples": [
            {
              "en": "How many apples?",
              "vi": "Có bao nhiêu quả táo?",
              "emoji": "🍎"
            },
            {
              "en": "I see three apples.",
              "vi": "Con thấy ba quả táo.",
              "emoji": "3️⃣"
            }
          ]
        },
        {
          "title": "Mẫu 2: Count the ... (Hãy đếm ...)",
          "level": 1,
          "examples": [
            {
              "en": "Count the stars.",
              "vi": "Hãy đếm ngôi sao.",
              "emoji": "⭐"
            },
            {
              "en": "Count to five.",
              "vi": "Hãy đếm đến năm.",
              "emoji": "🖐️"
            }
          ]
        },
        {
          "title": "Mẫu 3: I have ... (Con có ...)",
          "level": 1,
          "examples": [
            {
              "en": "I have ten fingers.",
              "vi": "Con có mười ngón tay.",
              "emoji": "👐"
            },
            {
              "en": "I have two toys.",
              "vi": "Con có hai đồ chơi.",
              "emoji": "🧸"
            }
          ]
        },
        {
          "title": "Mẫu 4: One plus one is ... (Một cộng một là ...)",
          "level": 2,
          "examples": [
            {
              "en": "One plus one is two.",
              "vi": "Một cộng một là hai.",
              "emoji": "➕"
            },
            {
              "en": "Two plus two is four.",
              "vi": "Hai cộng hai là bốn.",
              "emoji": "4️⃣"
            }
          ]
        },
        {
          "title": "Mẫu 5: This is number ... (Đây là số ...)",
          "level": 1,
          "examples": [
            {
              "en": "This is number eight.",
              "vi": "Đây là số tám.",
              "emoji": "8️⃣"
            },
            {
              "en": "My favorite number is seven.",
              "vi": "Số yêu thích của con là bảy.",
              "emoji": "7️⃣"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "Let's count the fruits! I see one apple, two bananas, and three oranges. There are many fruits on the table. Yummy!",
          "vi": "Cùng đếm trái cây nào! Con thấy một quả táo, hai quả chuối và ba quả cam. Có nhiều trái cây trên bàn. Ngon quá!",
          "level": 1
        },
        {
          "en": "At school, I learn numbers. I can count from one to ten. One plus one is two. I am so smart!",
          "vi": "Ở trường, con học các con số. Con có thể đếm từ một đến mười. Một cộng một là hai. Con thật thông minh!",
          "level": 2
        },
        {
          "en": "I have many toys, but only one favorite teddy bear. I have two hands to hug it. I am very happy.",
          "vi": "Con có nhiều đồ chơi, nhưng chỉ có một chú gấu bông yêu thích nhất. Con có hai bàn tay để ôm nó. Con rất vui.",
          "level": 1
        }
      ]
    },
    {
      "id": "wild-animals",
      "title": "Động vật hoang dã",
      "icon": "🦁",
      "olderOnly": false,
      "words": [
        {
          "id": "wild-animals-elephant",
          "en": "elephant",
          "display": "Elephant",
          "vi": "con voi",
          "emoji": "🐘",
          "riddle": "Which huge gray animal has a very long trunk?",
          "riddleVi": "Loài vật màu xám khổng lồ nào có cái vòi rất dài?",
          "examples": [
            {
              "en": "The elephant is big.",
              "vi": "Con voi thật to."
            },
            {
              "en": "The elephant has a long trunk.",
              "vi": "Con voi có cái vòi dài."
            }
          ],
          "phonics": {
            "initial": "e",
            "chunks": null
          },
          "say": "elephant",
          "find": "Find the elephant.",
          "difficulty": 1
        },
        {
          "id": "wild-animals-monkey",
          "en": "monkey",
          "display": "Monkey",
          "vi": "con khỉ",
          "emoji": "🐵",
          "riddle": "Which playful animal loves climbing trees and eating bananas?",
          "riddleVi": "Loài vật tinh nghịch nào thích trèo cây và ăn chuối?",
          "examples": [
            {
              "en": "The monkey eats a banana.",
              "vi": "Con khỉ ăn chuối."
            },
            {
              "en": "The monkey climbs the tree.",
              "vi": "Con khỉ trèo lên cây."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "monkey",
          "find": "Find the monkey.",
          "difficulty": 1
        },
        {
          "id": "wild-animals-tiger",
          "en": "tiger",
          "display": "Tiger",
          "vi": "con hổ",
          "emoji": "🐯",
          "riddle": "Which big orange cat has black stripes?",
          "riddleVi": "Loài mèo lớn màu cam nào có những vằn đen trên thân?",
          "examples": [
            {
              "en": "The tiger is fast.",
              "vi": "Con hổ chạy rất nhanh."
            },
            {
              "en": "The tiger has black stripes.",
              "vi": "Con hổ có những vằn đen."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "tiger",
          "find": "Find the tiger.",
          "difficulty": 1
        },
        {
          "id": "wild-animals-lion",
          "en": "lion",
          "display": "Lion",
          "vi": "sư tử",
          "emoji": "🦁",
          "riddle": "Which animal is called the king of the jungle and roars loudly?",
          "riddleVi": "Loài vật nào được gọi là chúa tể rừng xanh và gầm rất to?",
          "examples": [
            {
              "en": "The lion is the king of the jungle.",
              "vi": "Sư tử là chúa tể rừng xanh."
            },
            {
              "en": "The lion roars.",
              "vi": "Sư tử gầm vang."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": null
          },
          "say": "lion",
          "find": "Find the lion.",
          "difficulty": 1
        },
        {
          "id": "wild-animals-bear",
          "en": "bear",
          "display": "Bear",
          "vi": "con gấu",
          "emoji": "🐻",
          "riddle": "Which big furry animal loves eating honey?",
          "riddleVi": "Loài vật to lớn nhiều lông nào rất thích ăn mật ong?",
          "examples": [
            {
              "en": "The bear likes honey.",
              "vi": "Con gấu thích mật ong."
            },
            {
              "en": "The bear is brown.",
              "vi": "Con gấu màu nâu."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "bear",
          "find": "Find the bear.",
          "difficulty": 1
        },
        {
          "id": "wild-animals-giraffe",
          "en": "giraffe",
          "display": "Giraffe",
          "vi": "hươu cao cổ",
          "emoji": "🦒",
          "riddle": "Which animal is the tallest and has a super long neck?",
          "riddleVi": "Loài vật nào cao nhất và có chiếc cổ siêu dài?",
          "examples": [
            {
              "en": "The giraffe is tall.",
              "vi": "Hươu cao cổ rất cao."
            },
            {
              "en": "The giraffe has a long neck.",
              "vi": "Hươu cao cổ có chiếc cổ dài."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "giraffe",
          "find": "Find the giraffe.",
          "difficulty": 2
        },
        {
          "id": "wild-animals-fox",
          "en": "fox",
          "display": "Fox",
          "vi": "con cáo",
          "emoji": "🦊",
          "riddle": "Which clever orange animal has a big bushy tail?",
          "riddleVi": "Loài vật màu cam thông minh nào có cái đuôi xù lớn?",
          "examples": [
            {
              "en": "The fox is clever.",
              "vi": "Con cáo rất khôn ngoan."
            },
            {
              "en": "I see a red fox.",
              "vi": "Con thấy một con cáo đỏ."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": [
              "f",
              "o",
              "x"
            ]
          },
          "say": "fox",
          "find": "Find the fox.",
          "difficulty": 2
        },
        {
          "id": "wild-animals-wolf",
          "en": "wolf",
          "display": "Wolf",
          "vi": "con sói",
          "emoji": "🐺",
          "riddle": "Which wild gray dog howls at the moon?",
          "riddleVi": "Loài chó hoang màu xám nào hay hú dưới ánh trăng?",
          "examples": [
            {
              "en": "The wolf howls at the moon.",
              "vi": "Con sói hú dưới trăng."
            },
            {
              "en": "The wolf is gray.",
              "vi": "Con sói màu xám."
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "wolf",
          "find": "Find the wolf.",
          "difficulty": 3
        },
        {
          "id": "wild-animals-deer",
          "en": "deer",
          "display": "Deer",
          "vi": "con hươu",
          "emoji": "🦌",
          "riddle": "Which gentle forest animal runs fast and has antlers?",
          "riddleVi": "Loài vật hiền lành trong rừng nào chạy nhanh và có cặp sừng nhánh?",
          "examples": [
            {
              "en": "The deer runs fast.",
              "vi": "Con hươu chạy nhanh."
            },
            {
              "en": "The deer is gentle.",
              "vi": "Con hươu rất hiền."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": null
          },
          "say": "deer",
          "find": "Find the deer.",
          "difficulty": 3
        },
        {
          "id": "wild-animals-camel",
          "en": "camel",
          "display": "Camel",
          "vi": "lạc đà",
          "emoji": "🐪",
          "riddle": "Which desert animal has a hump on its back?",
          "riddleVi": "Loài vật sống ở sa mạc nào có cái bướu trên lưng?",
          "examples": [
            {
              "en": "The camel lives in the desert.",
              "vi": "Lạc đà sống ở sa mạc."
            },
            {
              "en": "The camel has a hump.",
              "vi": "Lạc đà có cái bướu trên lưng."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "camel",
          "find": "Find the camel.",
          "difficulty": 2
        },
        {
          "id": "wild-animals-kangaroo",
          "en": "kangaroo",
          "display": "Kangaroo",
          "vi": "chuột túi kangaroo",
          "emoji": "🦘",
          "riddle": "Which animal jumps high and carries its baby in a pouch?",
          "riddleVi": "Loài vật nào nhảy rất cao và địu con trong chiếc túi trước bụng?",
          "examples": [
            {
              "en": "The kangaroo jumps high.",
              "vi": "Kangaroo nhảy rất cao."
            },
            {
              "en": "The baby sits in the pouch.",
              "vi": "Kangaroo con ngồi trong túi của mẹ."
            }
          ],
          "phonics": {
            "initial": "k",
            "chunks": null
          },
          "say": "kangaroo",
          "find": "Find the kangaroo.",
          "difficulty": 2
        },
        {
          "id": "wild-animals-rhino",
          "en": "rhino",
          "display": "Rhino",
          "vi": "tê giác",
          "emoji": "🦏",
          "riddle": "Which heavy gray animal has a big horn on its nose?",
          "riddleVi": "Loài vật màu xám nặng nề nào có chiếc sừng lớn trên mũi?",
          "examples": [
            {
              "en": "The rhino is strong.",
              "vi": "Tê giác rất khỏe."
            },
            {
              "en": "The rhino has a horn.",
              "vi": "Tê giác có chiếc sừng trên mũi."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "rhino",
          "find": "Find the rhino.",
          "difficulty": 3
        },
        {
          "id": "wild-animals-zebra",
          "en": "zebra",
          "display": "Zebra",
          "vi": "ngựa vằn",
          "emoji": "🦓",
          "riddle": "Which animal looks like a horse with black and white stripes?",
          "riddleVi": "Loài vật nào trông giống con ngựa nhưng có sọc đen trắng?",
          "examples": [
            {
              "en": "The zebra has stripes.",
              "vi": "Ngựa vằn có những sọc."
            },
            {
              "en": "The zebra is black and white.",
              "vi": "Ngựa vằn màu đen và trắng."
            }
          ],
          "phonics": {
            "initial": "z",
            "chunks": null
          },
          "say": "zebra",
          "find": "Find the zebra.",
          "difficulty": 2
        },
        {
          "id": "wild-animals-bat",
          "en": "bat",
          "display": "Bat",
          "vi": "con dơi",
          "emoji": "🦇",
          "riddle": "Which small animal flies at night and sleeps upside down?",
          "riddleVi": "Loài vật nhỏ nào bay vào ban đêm và ngủ treo ngược mình?",
          "examples": [
            {
              "en": "The bat flies at night.",
              "vi": "Con dơi bay vào ban đêm."
            },
            {
              "en": "The bat is small.",
              "vi": "Con dơi rất nhỏ."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": [
              "b",
              "a",
              "t"
            ]
          },
          "say": "bat",
          "find": "Find the bat.",
          "difficulty": 2
        },
        {
          "id": "wild-animals-owl",
          "en": "owl",
          "display": "Owl",
          "vi": "cú mèo",
          "emoji": "🦉",
          "riddle": "Which night bird has big round eyes and says hoot?",
          "riddleVi": "Loài chim sống về đêm nào có đôi mắt tròn to và kêu hù hù?",
          "examples": [
            {
              "en": "The owl has big eyes.",
              "vi": "Cú mèo có đôi mắt to."
            },
            {
              "en": "The owl says hoot.",
              "vi": "Cú mèo kêu hù hù."
            }
          ],
          "phonics": {
            "initial": "o",
            "chunks": null
          },
          "say": "owl",
          "find": "Find the owl.",
          "difficulty": 2
        },
        {
          "id": "wild-animals-squirrel",
          "en": "squirrel",
          "display": "Squirrel",
          "vi": "con sóc",
          "emoji": "🐿️",
          "riddle": "Which small furry animal climbs trees and collects nuts?",
          "riddleVi": "Loài vật nhỏ có bộ lông mềm nào thích trèo cây và nhặt hạt dẻ?",
          "examples": [
            {
              "en": "The squirrel eats nuts.",
              "vi": "Con sóc ăn hạt."
            },
            {
              "en": "The squirrel is fast.",
              "vi": "Con sóc chạy rất nhanh."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "squirrel",
          "find": "Find the squirrel.",
          "difficulty": 3
        },
        {
          "id": "wild-animals-snake",
          "en": "snake",
          "display": "Snake",
          "vi": "con rắn",
          "emoji": "🐍",
          "riddle": "Which long animal has no legs and slithers on the ground?",
          "riddleVi": "Loài vật dài nào không có chân và trườn trên mặt đất?",
          "examples": [
            {
              "en": "The snake is long.",
              "vi": "Con rắn thật dài."
            },
            {
              "en": "The snake has no legs.",
              "vi": "Con rắn không có chân."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "n",
              "a",
              "k",
              "e"
            ]
          },
          "say": "snake",
          "find": "Find the snake.",
          "difficulty": 1
        },
        {
          "id": "wild-animals-crocodile",
          "en": "crocodile",
          "display": "Crocodile",
          "vi": "cá sấu",
          "emoji": "🐊",
          "riddle": "Which green water animal has huge jaws and sharp teeth?",
          "riddleVi": "Loài vật màu xanh sống dưới nước nào có hàm lớn và răng sắc nhọn?",
          "examples": [
            {
              "en": "The crocodile swims.",
              "vi": "Cá sấu đang bơi."
            },
            {
              "en": "The crocodile has big teeth.",
              "vi": "Cá sấu có hàm răng to."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "crocodile",
          "find": "Find the crocodile.",
          "difficulty": 2
        },
        {
          "id": "wild-animals-hippo",
          "en": "hippo",
          "display": "Hippo",
          "vi": "hà mã",
          "emoji": "🦛",
          "riddle": "Which very heavy animal loves staying in river water?",
          "riddleVi": "Loài vật rất nặng nào thích ngâm mình dưới dòng sông?",
          "examples": [
            {
              "en": "The hippo is heavy.",
              "vi": "Hà mã rất nặng."
            },
            {
              "en": "The hippo is in the water.",
              "vi": "Hà mã ở dưới nước."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "hippo",
          "find": "Find the hippo.",
          "difficulty": 3
        },
        {
          "id": "wild-animals-panda",
          "en": "panda",
          "display": "Panda",
          "vi": "gấu trúc",
          "emoji": "🐼",
          "riddle": "Which cute black and white bear eats bamboo?",
          "riddleVi": "Loài gấu đen trắng dễ thương nào thích ăn lá tre?",
          "examples": [
            {
              "en": "The panda eats bamboo.",
              "vi": "Gấu trúc ăn tre."
            },
            {
              "en": "The panda is cute.",
              "vi": "Gấu trúc thật dễ thương."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "panda",
          "find": "Find the panda.",
          "difficulty": 1
        },
        {
          "id": "wild-animals-koala",
          "en": "koala",
          "display": "Koala",
          "vi": "gấu koala",
          "emoji": "🐨",
          "riddle": "Which gray animal sleeps in trees and eats leaves?",
          "riddleVi": "Con vật màu xám nào ngủ trên cây và ăn lá?",
          "examples": [
            {
              "en": "The koala is cute.",
              "vi": "Gấu koala thật dễ thương."
            },
            {
              "en": "The koala sleeps in the tree.",
              "vi": "Gấu koala ngủ trên cây."
            }
          ],
          "phonics": {
            "initial": "k",
            "chunks": null
          },
          "say": "koala",
          "find": "Find the koala.",
          "difficulty": 2
        },
        {
          "id": "wild-animals-parrot",
          "en": "parrot",
          "display": "Parrot",
          "vi": "con vẹt",
          "emoji": "🦜",
          "riddle": "Which colorful bird can copy what you say?",
          "riddleVi": "Loài chim nhiều màu nào bắt chước được lời con nói?",
          "examples": [
            {
              "en": "The parrot is green and red.",
              "vi": "Con vẹt màu xanh và đỏ."
            },
            {
              "en": "The parrot can talk.",
              "vi": "Con vẹt biết nói."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "parrot",
          "find": "Find the parrot.",
          "difficulty": 2
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: The ... is ... (Con ... thì ...)",
          "level": 1,
          "examples": [
            {
              "en": "The elephant is big.",
              "vi": "Con voi thì to.",
              "emoji": "🐘"
            },
            {
              "en": "The giraffe is tall.",
              "vi": "Con hươu cao cổ thì cao.",
              "emoji": "🦒"
            }
          ]
        },
        {
          "title": "Mẫu 2: I see a... (Con thấy một con...)",
          "level": 1,
          "examples": [
            {
              "en": "I see a lion.",
              "vi": "Con thấy một con sư tử.",
              "emoji": "🦁"
            },
            {
              "en": "I see a monkey.",
              "vi": "Con thấy một con khỉ.",
              "emoji": "🐵"
            }
          ]
        },
        {
          "title": "Mẫu 3: It has a... (Nó có một cái...)",
          "level": 1,
          "examples": [
            {
              "en": "It has a long neck.",
              "vi": "Nó có một cái cổ dài.",
              "emoji": "🦒"
            },
            {
              "en": "It has a horn.",
              "vi": "Nó có một cái sừng.",
              "emoji": "🦏"
            }
          ]
        },
        {
          "title": "Mẫu 4: Can you see the...? (Con có thấy con... không?)",
          "level": 2,
          "examples": [
            {
              "en": "Can you see the tiger?",
              "vi": "Con có thấy con hổ không?",
              "emoji": "🐯"
            },
            {
              "en": "Can you see the bat?",
              "vi": "Con có thấy con dơi không?",
              "emoji": "🦇"
            }
          ]
        },
        {
          "title": "Mẫu 5: ... likes ... (Con ... thích ...)",
          "level": 1,
          "examples": [
            {
              "en": "The bear likes honey.",
              "vi": "Gấu thích mật ong.",
              "emoji": "🐻"
            },
            {
              "en": "The panda likes bamboo.",
              "vi": "Gấu trúc thích tre.",
              "emoji": "🐼"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "I see a big elephant. I see a strong lion and a fast tiger. The jungle is very big!",
          "vi": "Con thấy một con voi lớn. Con thấy sư tử mạnh mẽ và hổ chạy nhanh. Khu rừng thật là rộng lớn!",
          "level": 1
        },
        {
          "en": "The monkey climbs the tree. It eats a banana. The tall giraffe looks at the monkey.",
          "vi": "Con khỉ trèo lên cây. Nó ăn một quả chuối. Con hươu cao cổ cao lớn nhìn chú khỉ.",
          "level": 1
        },
        {
          "en": "At night, the owl wakes up. The small bat flies in the sky. The bear is sleeping in the cave.",
          "vi": "Vào ban đêm, cú mèo thức dậy. Con dơi nhỏ bay trên trời. Con gấu thì đang ngủ trong hang.",
          "level": 2
        }
      ]
    },
    {
      "id": "farm-sea",
      "title": "Nông trại và biển cả",
      "icon": "🐬",
      "olderOnly": false,
      "words": [
        {
          "id": "farm-sea-cat",
          "en": "cat",
          "display": "Cat",
          "vi": "con mèo",
          "emoji": "🐱",
          "riddle": "Which cute pet says meow and loves chasing mice?",
          "riddleVi": "Thú cưng dễ thương nào kêu meo meo và thích bắt chuột?",
          "examples": [
            {
              "en": "The cat is cute.",
              "vi": "Con mèo thật dễ thương."
            },
            {
              "en": "The cat says meow.",
              "vi": "Con mèo kêu meo meo."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": [
              "c",
              "a",
              "t"
            ]
          },
          "say": "cat",
          "find": "Find the cat.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-dog",
          "en": "dog",
          "display": "Dog",
          "vi": "con chó",
          "emoji": "🐶",
          "riddle": "Which loyal pet says woof and wags its tail?",
          "riddleVi": "Thú cưng trung thành nào sủa gâu gâu và vẫy đuôi?",
          "examples": [
            {
              "en": "The dog runs to me.",
              "vi": "Con chó chạy đến chỗ con."
            },
            {
              "en": "The dog says woof.",
              "vi": "Con chó kêu gâu gâu."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": [
              "d",
              "o",
              "g"
            ]
          },
          "say": "dog",
          "find": "Find the dog.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-pig",
          "en": "pig",
          "display": "Pig",
          "vi": "con lợn",
          "emoji": "🐷",
          "riddle": "Which pink farm animal has a curly tail and says oink?",
          "riddleVi": "Con vật màu hồng ở trang trại nào có đuôi xoăn và kêu ủn ỉn?",
          "examples": [
            {
              "en": "The pig is pink.",
              "vi": "Con lợn màu hồng."
            },
            {
              "en": "The pig says oink.",
              "vi": "Con lợn kêu ủn ỉn."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": [
              "p",
              "i",
              "g"
            ]
          },
          "say": "pig",
          "find": "Find the pig.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-cow",
          "en": "cow",
          "display": "Cow",
          "vi": "con bò",
          "emoji": "🐮",
          "riddle": "Which farm animal says moo and gives us milk?",
          "riddleVi": "Con vật ở trang trại nào kêu muuu và cho chúng ta sữa?",
          "examples": [
            {
              "en": "The cow gives us milk.",
              "vi": "Con bò cho chúng ta sữa."
            },
            {
              "en": "The cow says moo.",
              "vi": "Con bò kêu muuu."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": [
              "c",
              "ow"
            ]
          },
          "say": "cow",
          "find": "Find the cow.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-duck",
          "en": "duck",
          "display": "Duck",
          "vi": "con vịt",
          "emoji": "🦆",
          "riddle": "Which farm bird swims on ponds and says quack?",
          "riddleVi": "Loài chim ở trang trại nào bơi trên ao và kêu cạp cạp?",
          "examples": [
            {
              "en": "The duck swims in the pond.",
              "vi": "Con vịt bơi trong ao."
            },
            {
              "en": "The duck says quack.",
              "vi": "Con vịt kêu cạp cạp."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": [
              "d",
              "u",
              "ck"
            ]
          },
          "say": "duck",
          "find": "Find the duck.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-chicken",
          "en": "chicken",
          "display": "Chicken",
          "vi": "con gà",
          "emoji": "🐔",
          "riddle": "Which farm bird lays eggs every morning?",
          "riddleVi": "Loài gia cầm ở trang trại nào đẻ trứng mỗi sáng?",
          "examples": [
            {
              "en": "The chicken lays eggs.",
              "vi": "Con gà đẻ trứng."
            },
            {
              "en": "I like chickens.",
              "vi": "Con thích gà."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "chicken",
          "find": "Find the chicken.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-horse",
          "en": "horse",
          "display": "Horse",
          "vi": "con ngựa",
          "emoji": "🐴",
          "riddle": "Which fast farm animal can people ride on?",
          "riddleVi": "Con vật chạy nhanh ở trang trại nào mà mọi người có thể cưỡi lên?",
          "examples": [
            {
              "en": "The horse runs fast.",
              "vi": "Con ngựa chạy nhanh."
            },
            {
              "en": "I want to ride a horse.",
              "vi": "Con muốn cưỡi ngựa."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "horse",
          "find": "Find the horse.",
          "difficulty": 2
        },
        {
          "id": "farm-sea-sheep",
          "en": "sheep",
          "display": "Sheep",
          "vi": "con cừu",
          "emoji": "🐑",
          "riddle": "Which fluffy white farm animal gives us soft wool?",
          "riddleVi": "Con vật màu trắng bông xù ở trang trại nào cho chúng ta len mềm?",
          "examples": [
            {
              "en": "The sheep is white.",
              "vi": "Con cừu màu trắng."
            },
            {
              "en": "The sheep has soft wool.",
              "vi": "Con cừu có bộ lông mềm."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "sheep",
          "find": "Find the sheep.",
          "difficulty": 2
        },
        {
          "id": "farm-sea-goat",
          "en": "goat",
          "display": "Goat",
          "vi": "con dê",
          "emoji": "🐐",
          "riddle": "Which farm animal has a beard, two horns, and eats grass?",
          "riddleVi": "Con vật ở trang trại nào có râu, hai sừng và thích ăn cỏ?",
          "examples": [
            {
              "en": "The goat likes grass.",
              "vi": "Con dê thích ăn cỏ."
            },
            {
              "en": "The goat has two horns.",
              "vi": "Con dê có hai chiếc sừng."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": [
              "g",
              "oa",
              "t"
            ]
          },
          "say": "goat",
          "find": "Find the goat.",
          "difficulty": 3
        },
        {
          "id": "farm-sea-rabbit",
          "en": "rabbit",
          "display": "Rabbit",
          "vi": "con thỏ",
          "emoji": "🐰",
          "riddle": "Which cute animal has long ears and loves carrots?",
          "riddleVi": "Con vật dễ thương nào có đôi tai dài và rất thích ăn cà rốt?",
          "examples": [
            {
              "en": "The rabbit hops.",
              "vi": "Con thỏ nhảy nhót."
            },
            {
              "en": "The rabbit has long ears.",
              "vi": "Con thỏ có đôi tai dài."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": [
              "r",
              "a",
              "bb",
              "i",
              "t"
            ]
          },
          "say": "rabbit",
          "find": "Find the rabbit.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-fish",
          "en": "fish",
          "display": "Fish",
          "vi": "con cá",
          "emoji": "🐟",
          "riddle": "Which small animal lives underwater and swims with fins?",
          "riddleVi": "Con vật nhỏ nào sống dưới nước và bơi bằng vây?",
          "examples": [
            {
              "en": "The fish swims.",
              "vi": "Con cá đang bơi."
            },
            {
              "en": "I have a goldfish.",
              "vi": "Con có một con cá vàng."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": [
              "f",
              "i",
              "sh"
            ]
          },
          "say": "fish",
          "find": "Find the fish.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-shark",
          "en": "shark",
          "display": "Shark",
          "vi": "cá mập",
          "emoji": "🦈",
          "riddle": "Which scary ocean hunter has rows of sharp teeth?",
          "riddleVi": "Kẻ săn mồi đáng sợ nào dưới đại dương có nhiều hàng răng sắc nhọn?",
          "examples": [
            {
              "en": "The shark is scary.",
              "vi": "Cá mập trông đáng sợ."
            },
            {
              "en": "The shark has sharp teeth.",
              "vi": "Cá mập có hàm răng sắc."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "shark",
          "find": "Find the shark.",
          "difficulty": 2
        },
        {
          "id": "farm-sea-whale",
          "en": "whale",
          "display": "Whale",
          "vi": "cá voi",
          "emoji": "🐳",
          "riddle": "Which giant animal is the biggest in the ocean?",
          "riddleVi": "Loài vật khổng lồ nào lớn nhất dưới đại dương?",
          "examples": [
            {
              "en": "The whale is huge.",
              "vi": "Cá voi khổng lồ."
            },
            {
              "en": "The whale lives in the sea.",
              "vi": "Cá voi sống dưới biển."
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "whale",
          "find": "Find the whale.",
          "difficulty": 2
        },
        {
          "id": "farm-sea-octopus",
          "en": "octopus",
          "display": "Octopus",
          "vi": "bạch tuộc",
          "emoji": "🐙",
          "riddle": "Which sea animal has eight long arms?",
          "riddleVi": "Loài vật biển nào có tới tám chiếc xúc tu dài?",
          "examples": [
            {
              "en": "The octopus has eight arms.",
              "vi": "Bạch tuộc có tám xúc tu."
            },
            {
              "en": "The octopus lives in the sea.",
              "vi": "Bạch tuộc sống dưới biển."
            }
          ],
          "phonics": {
            "initial": "o",
            "chunks": null
          },
          "say": "octopus",
          "find": "Find the octopus.",
          "difficulty": 2
        },
        {
          "id": "farm-sea-crab",
          "en": "crab",
          "display": "Crab",
          "vi": "con cua",
          "emoji": "🦀",
          "riddle": "Which sea animal has two claws and walks sideways?",
          "riddleVi": "Loài vật biển nào có hai chiếc càng và bò ngang?",
          "examples": [
            {
              "en": "The crab has two claws.",
              "vi": "Con cua có hai cái càng."
            },
            {
              "en": "The crab walks sideways.",
              "vi": "Con cua bò ngang."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": [
              "c",
              "r",
              "a",
              "b"
            ]
          },
          "say": "crab",
          "find": "Find the crab.",
          "difficulty": 2
        },
        {
          "id": "farm-sea-dolphin",
          "en": "dolphin",
          "display": "Dolphin",
          "vi": "cá heo",
          "emoji": "🐬",
          "riddle": "Which smart, friendly sea animal jumps out of the waves?",
          "riddleVi": "Loài vật biển thông minh, thân thiện nào hay nhảy lên khỏi mặt sóng?",
          "examples": [
            {
              "en": "The dolphin is smart.",
              "vi": "Cá heo rất thông minh."
            },
            {
              "en": "The dolphin jumps out of the water.",
              "vi": "Cá heo nhảy lên khỏi mặt nước."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": null
          },
          "say": "dolphin",
          "find": "Find the dolphin.",
          "difficulty": 2
        },
        {
          "id": "farm-sea-turtle",
          "en": "turtle",
          "display": "Turtle",
          "vi": "con rùa",
          "emoji": "🐢",
          "riddle": "Which slow animal carries a hard shell on its back?",
          "riddleVi": "Loài vật chậm chạp nào mang chiếc mai cứng trên lưng?",
          "examples": [
            {
              "en": "The turtle is slow.",
              "vi": "Con rùa đi rất chậm."
            },
            {
              "en": "The turtle has a hard shell.",
              "vi": "Con rùa có cái mai cứng."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "turtle",
          "find": "Find the turtle.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-frog",
          "en": "frog",
          "display": "Frog",
          "vi": "con ếch",
          "emoji": "🐸",
          "riddle": "Which green animal jumps high and says ribbit?",
          "riddleVi": "Con vật màu xanh nào nhảy rất cao và kêu ộp ộp?",
          "examples": [
            {
              "en": "The frog jumps.",
              "vi": "Con ếch nhảy."
            },
            {
              "en": "The frog is green.",
              "vi": "Con ếch màu xanh lá."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": [
              "f",
              "r",
              "o",
              "g"
            ]
          },
          "say": "frog",
          "find": "Find the frog.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-penguin",
          "en": "penguin",
          "display": "Penguin",
          "vi": "chim cánh cụt",
          "emoji": "🐧",
          "riddle": "Which black and white bird lives on ice and cannot fly?",
          "riddleVi": "Loài chim đen trắng nào sống trên băng và không biết bay?",
          "examples": [
            {
              "en": "The penguin is cute.",
              "vi": "Chim cánh cụt thật dễ thương."
            },
            {
              "en": "The penguin walks on the ice.",
              "vi": "Chim cánh cụt đi trên băng."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "penguin",
          "find": "Find the penguin.",
          "difficulty": 2
        },
        {
          "id": "farm-sea-bird",
          "en": "bird",
          "display": "Bird",
          "vi": "con chim",
          "emoji": "🐦",
          "riddle": "Which animal has feathers, wings, and sings in trees?",
          "riddleVi": "Loài vật nào có lông vũ, có cánh và hót trên cây?",
          "examples": [
            {
              "en": "The bird sings.",
              "vi": "Con chim đang hót."
            },
            {
              "en": "The bird flies in the sky.",
              "vi": "Con chim bay trên trời."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "bird",
          "find": "Find the bird.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-mouse",
          "en": "mouse",
          "display": "Mouse",
          "vi": "con chuột",
          "emoji": "🐭",
          "riddle": "Which small gray animal has a long tail and likes cheese?",
          "riddleVi": "Con vật nhỏ màu xám nào có đuôi dài và thích phô mai?",
          "examples": [
            {
              "en": "The mouse is small.",
              "vi": "Con chuột thật nhỏ."
            },
            {
              "en": "The cat sees the mouse.",
              "vi": "Con mèo nhìn thấy con chuột."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "mouse",
          "find": "Find the mouse.",
          "difficulty": 1
        },
        {
          "id": "farm-sea-seashell",
          "en": "seashell",
          "display": "Seashell",
          "vi": "vỏ ốc biển",
          "emoji": "🐚",
          "riddle": "What pretty shell do you find on the beach?",
          "riddleVi": "Chiếc vỏ xinh nào con nhặt được trên bãi biển?",
          "examples": [
            {
              "en": "I found a seashell.",
              "vi": "Con nhặt được một vỏ ốc biển."
            },
            {
              "en": "The seashell is pretty.",
              "vi": "Vỏ ốc biển thật xinh."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "seashell",
          "find": "Find the seashell.",
          "difficulty": 2
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: The ... says ... (Con ... kêu ...)",
          "level": 1,
          "examples": [
            {
              "en": "The cow says moo.",
              "vi": "Con bò kêu muuu.",
              "emoji": "🐮"
            },
            {
              "en": "The duck says quack.",
              "vi": "Con vịt kêu cạp cạp.",
              "emoji": "🦆"
            }
          ]
        },
        {
          "title": "Mẫu 2: ... lives in ... (Con ... sống ở ...)",
          "level": 1,
          "examples": [
            {
              "en": "A fish lives in water.",
              "vi": "Cá sống dưới nước.",
              "emoji": "🐟"
            },
            {
              "en": "A sheep lives on a farm.",
              "vi": "Cừu sống ở trang trại.",
              "emoji": "🐑"
            }
          ]
        },
        {
          "title": "Mẫu 3: I like ... (Con thích con...)",
          "level": 1,
          "examples": [
            {
              "en": "I like cats.",
              "vi": "Con thích mèo.",
              "emoji": "🐱"
            },
            {
              "en": "I like rabbits.",
              "vi": "Con thích thỏ.",
              "emoji": "🐰"
            }
          ]
        },
        {
          "title": "Mẫu 4: Is it a ...? (Đó là con... không?)",
          "level": 2,
          "examples": [
            {
              "en": "Is it a shark?",
              "vi": "Đó là cá mập không?",
              "emoji": "🦈"
            },
            {
              "en": "Is it a dolphin?",
              "vi": "Đó là cá heo không?",
              "emoji": "🐬"
            }
          ]
        },
        {
          "title": "Mẫu 5: The ... is ... (Con ... thì ...)",
          "level": 1,
          "examples": [
            {
              "en": "The horse is fast.",
              "vi": "Con ngựa thì nhanh.",
              "emoji": "🐴"
            },
            {
              "en": "The turtle is slow.",
              "vi": "Con rùa thì chậm.",
              "emoji": "🐢"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "I go to the farm. The cow says moo. The sheep is white and soft. I like the farm!",
          "vi": "Con đi thăm trang trại. Con bò kêu muuu. Con cừu trắng và mềm mại. Con thích trang trại!",
          "level": 1
        },
        {
          "en": "The dolphin is smart. The turtle is very slow. A big whale swims in the deep blue sea.",
          "vi": "Cá heo thông minh. Con rùa rất chậm chạp. Một con cá voi lớn bơi dưới biển xanh sâu thẳm.",
          "level": 2
        },
        {
          "en": "The dog runs with a ball. The cat is sleeping on the chair. They are good friends.",
          "vi": "Con chó chạy với quả bóng. Con mèo đang ngủ trên ghế. Chúng là những người bạn tốt.",
          "level": 1
        }
      ]
    },
    {
      "id": "food",
      "title": "Đồ ăn và thức uống",
      "icon": "🍎",
      "olderOnly": false,
      "words": [
        {
          "id": "food-apple",
          "en": "apple",
          "display": "Apple",
          "vi": "quả táo",
          "emoji": "🍎",
          "riddle": "Which round red fruit is crunchy and sweet?",
          "riddleVi": "Quả tròn màu đỏ nào giòn và ngọt?",
          "examples": [
            {
              "en": "I eat an apple.",
              "vi": "Con ăn một quả táo."
            },
            {
              "en": "The apple is red.",
              "vi": "Quả táo màu đỏ."
            }
          ],
          "phonics": {
            "initial": "a",
            "chunks": null
          },
          "say": "apple",
          "find": "Find the apple.",
          "difficulty": 1
        },
        {
          "id": "food-banana",
          "en": "banana",
          "display": "Banana",
          "vi": "quả chuối",
          "emoji": "🍌",
          "riddle": "Which long yellow fruit do monkeys love to peel and eat?",
          "riddleVi": "Loài quả dài màu vàng nào mà các chú khỉ rất thích bóc vỏ ăn?",
          "examples": [
            {
              "en": "The banana is yellow.",
              "vi": "Quả chuối màu vàng."
            },
            {
              "en": "The banana is sweet.",
              "vi": "Quả chuối thật ngọt."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "banana",
          "find": "Find the banana.",
          "difficulty": 1
        },
        {
          "id": "food-orange",
          "en": "orange",
          "display": "Orange",
          "vi": "quả cam",
          "emoji": "🍊",
          "riddle": "Which round orange fruit do you peel and eat in pieces?",
          "riddleVi": "Quả tròn màu cam nào con bóc vỏ rồi ăn từng múi?",
          "examples": [
            {
              "en": "I drink orange juice.",
              "vi": "Con uống nước cam."
            },
            {
              "en": "I eat an orange.",
              "vi": "Con ăn một quả cam."
            }
          ],
          "phonics": {
            "initial": "o",
            "chunks": null
          },
          "say": "orange",
          "find": "Find the orange.",
          "difficulty": 2
        },
        {
          "id": "food-watermelon",
          "en": "watermelon",
          "display": "Watermelon",
          "vi": "quả dưa hấu",
          "emoji": "🍉",
          "riddle": "Which huge fruit is green outside and juicy red inside?",
          "riddleVi": "Loài quả khổng lồ nào vỏ ngoài màu xanh, ruột trong đỏ mọng?",
          "examples": [
            {
              "en": "The watermelon is big.",
              "vi": "Quả dưa hấu thật to."
            },
            {
              "en": "The watermelon is green outside.",
              "vi": "Vỏ dưa hấu màu xanh."
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "watermelon",
          "find": "Find the watermelon.",
          "difficulty": 2
        },
        {
          "id": "food-grapes",
          "en": "grapes",
          "display": "Grapes",
          "vi": "chùm nho",
          "emoji": "🍇",
          "riddle": "Which small purple fruit grows in bunches?",
          "riddleVi": "Loài quả nhỏ màu tím nào mọc thành từng chùm?",
          "examples": [
            {
              "en": "The grapes are purple.",
              "vi": "Chùm nho màu tím."
            },
            {
              "en": "The grapes are sweet.",
              "vi": "Nho thật ngọt."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "grapes",
          "find": "Find the grapes.",
          "difficulty": 2
        },
        {
          "id": "food-strawberry",
          "en": "strawberry",
          "display": "Strawberry",
          "vi": "quả dâu tây",
          "emoji": "🍓",
          "riddle": "Which small red berry has tiny seeds on the outside?",
          "riddleVi": "Loài quả mọng nhỏ màu đỏ nào có những hạt li ti ở bên ngoài?",
          "examples": [
            {
              "en": "The strawberry is red.",
              "vi": "Quả dâu tây màu đỏ."
            },
            {
              "en": "I like strawberries.",
              "vi": "Con thích dâu tây."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "strawberry",
          "find": "Find the strawberry.",
          "difficulty": 2
        },
        {
          "id": "food-mango",
          "en": "mango",
          "display": "Mango",
          "vi": "quả xoài",
          "emoji": "🥭",
          "riddle": "Which sweet tropical yellow fruit has a big flat seed inside?",
          "riddleVi": "Loài quả nhiệt đới màu vàng ngọt lịm nào có một hạt dẹt lớn ở giữa?",
          "examples": [
            {
              "en": "The mango is sweet.",
              "vi": "Quả xoài thật ngọt."
            },
            {
              "en": "The mango is yellow.",
              "vi": "Quả xoài màu vàng."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "mango",
          "find": "Find the mango.",
          "difficulty": 2
        },
        {
          "id": "food-pineapple",
          "en": "pineapple",
          "display": "Pineapple",
          "vi": "quả dứa",
          "emoji": "🍍",
          "riddle": "Which spiky yellow fruit has a green crown on top?",
          "riddleVi": "Loài quả màu vàng có mắt gai nào đội chiếc vương miện xanh trên đầu?",
          "examples": [
            {
              "en": "Mom cuts the pineapple.",
              "vi": "Mẹ gọt quả dứa."
            },
            {
              "en": "The pineapple is yellow.",
              "vi": "Quả dứa màu vàng."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "pineapple",
          "find": "Find the pineapple.",
          "difficulty": 2
        },
        {
          "id": "food-milk",
          "en": "milk",
          "display": "Milk",
          "vi": "sữa",
          "emoji": "🥛",
          "riddle": "Which white drink from cows makes your bones strong?",
          "riddleVi": "Thức uống màu trắng nào từ bò giúp xương con chắc khỏe?",
          "examples": [
            {
              "en": "Drink your milk!",
              "vi": "Uống sữa đi con!"
            },
            {
              "en": "The milk is white.",
              "vi": "Sữa màu trắng."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": [
              "m",
              "i",
              "l",
              "k"
            ]
          },
          "say": "milk",
          "find": "Find the milk.",
          "difficulty": 1
        },
        {
          "id": "food-water",
          "en": "water",
          "display": "Water",
          "vi": "nước",
          "emoji": "💧",
          "riddle": "Which clear drink do you need every day when you are thirsty?",
          "riddleVi": "Thức uống trong suốt nào con cần uống mỗi ngày khi khát?",
          "examples": [
            {
              "en": "I want some water.",
              "vi": "Con muốn uống nước."
            },
            {
              "en": "The water is cold.",
              "vi": "Nước thật mát."
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "water",
          "find": "Find the water.",
          "difficulty": 1
        },
        {
          "id": "food-juice",
          "en": "juice",
          "display": "Juice",
          "vi": "nước ép",
          "emoji": "🧃",
          "riddle": "Which sweet drink is squeezed from fresh fruits?",
          "riddleVi": "Thức uống ngọt mát nào được ép ra từ trái cây tươi?",
          "examples": [
            {
              "en": "I drink apple juice.",
              "vi": "Con uống nước ép táo."
            },
            {
              "en": "The juice is sweet.",
              "vi": "Nước ép thật ngọt."
            }
          ],
          "phonics": {
            "initial": "j",
            "chunks": null
          },
          "say": "juice",
          "find": "Find the juice.",
          "difficulty": 1
        },
        {
          "id": "food-tea",
          "en": "tea",
          "display": "Tea",
          "vi": "trà",
          "emoji": "🍵",
          "riddle": "Which warm drink is made by putting leaves in hot water?",
          "riddleVi": "Thức uống ấm nóng nào được pha bằng cách cho lá vào nước sôi?",
          "examples": [
            {
              "en": "This is a cup of tea.",
              "vi": "Đây là một cốc trà."
            },
            {
              "en": "The tea is hot.",
              "vi": "Trà đang nóng."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "tea",
          "find": "Find the tea.",
          "difficulty": 3
        },
        {
          "id": "food-rice",
          "en": "rice",
          "display": "Rice",
          "vi": "cơm",
          "emoji": "🍚",
          "riddle": "Which small white grains do we eat in a bowl every day?",
          "riddleVi": "Những hạt nhỏ màu trắng nào chúng ta ăn trong bát mỗi ngày?",
          "examples": [
            {
              "en": "I eat rice.",
              "vi": "Con ăn cơm."
            },
            {
              "en": "I have a bowl of rice.",
              "vi": "Con có một bát cơm."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": [
              "r",
              "i",
              "c",
              "e"
            ]
          },
          "say": "rice",
          "find": "Find the rice.",
          "difficulty": 1
        },
        {
          "id": "food-bread",
          "en": "bread",
          "display": "Bread",
          "vi": "bánh mì",
          "emoji": "🍞",
          "riddle": "Which soft baked food do we use to make sandwiches?",
          "riddleVi": "Món ăn nướng mềm nào chúng ta dùng để làm bánh kẹp?",
          "examples": [
            {
              "en": "I eat bread for breakfast.",
              "vi": "Con ăn bánh mì vào bữa sáng."
            },
            {
              "en": "I like bread.",
              "vi": "Con thích bánh mì."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "bread",
          "find": "Find the bread.",
          "difficulty": 1
        },
        {
          "id": "food-egg",
          "en": "egg",
          "display": "Egg",
          "vi": "quả trứng",
          "emoji": "🥚",
          "riddle": "Which oval food comes from a chicken and has a shell?",
          "riddleVi": "Món ăn hình bầu dục nào do gà đẻ ra và có lớp vỏ bọc ngoài?",
          "examples": [
            {
              "en": "Eat an egg.",
              "vi": "Ăn một quả trứng."
            },
            {
              "en": "The egg is white.",
              "vi": "Quả trứng màu trắng."
            }
          ],
          "phonics": {
            "initial": "e",
            "chunks": [
              "e",
              "gg"
            ]
          },
          "say": "egg",
          "find": "Find the egg.",
          "difficulty": 1
        },
        {
          "id": "food-meat",
          "en": "meat",
          "display": "Meat",
          "vi": "thịt",
          "emoji": "🥩",
          "riddle": "Which savory food comes from animals like cows or pigs?",
          "riddleVi": "Món ăn mặn nào đến từ các loài vật như bò hoặc lợn?",
          "examples": [
            {
              "en": "I eat rice and meat.",
              "vi": "Con ăn cơm với thịt."
            },
            {
              "en": "The meat is hot.",
              "vi": "Thịt đang nóng."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "meat",
          "find": "Find the meat.",
          "difficulty": 2
        },
        {
          "id": "food-soup",
          "en": "soup",
          "display": "Soup",
          "vi": "bát súp",
          "emoji": "♨️🥣",
          "riddle": "Which warm liquid food do you eat from a bowl with a spoon?",
          "riddleVi": "Món ăn nóng dạng lỏng nào con ăn bằng thìa trong bát?",
          "examples": [
            {
              "en": "I have a bowl of soup.",
              "vi": "Con có một bát súp."
            },
            {
              "en": "The soup is hot.",
              "vi": "Bát súp đang nóng."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "soup",
          "find": "Find the soup.",
          "difficulty": 2
        },
        {
          "id": "food-pizza",
          "en": "pizza",
          "display": "Pizza",
          "vi": "bánh pizza",
          "emoji": "🍕",
          "riddle": "Which round Italian food has cheese and toppings on crust?",
          "riddleVi": "Món ăn tròn nổi tiếng của Ý nào có phô mai và nhân phủ trên đế bánh?",
          "examples": [
            {
              "en": "I like pizza.",
              "vi": "Con thích bánh pizza."
            },
            {
              "en": "This is a big pizza.",
              "vi": "Đây là một chiếc pizza to."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "pizza",
          "find": "Find the pizza.",
          "difficulty": 2
        },
        {
          "id": "food-cake",
          "en": "cake",
          "display": "Cake",
          "vi": "bánh ngọt",
          "emoji": "🍰",
          "riddle": "Which sweet baked dessert do we put candles on for birthdays?",
          "riddleVi": "Món bánh ngọt nào chúng ta thường cắm nến vào ngày sinh nhật?",
          "examples": [
            {
              "en": "This is my birthday cake.",
              "vi": "Đây là bánh sinh nhật của con."
            },
            {
              "en": "The cake is sweet.",
              "vi": "Bánh thật ngọt."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": [
              "c",
              "a",
              "k",
              "e"
            ]
          },
          "say": "cake",
          "find": "Find the cake.",
          "difficulty": 1
        },
        {
          "id": "food-candy",
          "en": "candy",
          "display": "Candy",
          "vi": "cái kẹo",
          "emoji": "🍬",
          "riddle": "Which tiny sweet treat comes in colorful wrappers?",
          "riddleVi": "Món quà vặt nhỏ ngọt ngào nào được gói trong giấy nhiều màu sắc?",
          "examples": [
            {
              "en": "I want a candy.",
              "vi": "Con muốn một cái kẹo."
            },
            {
              "en": "The candy is sweet.",
              "vi": "Kẹo thật ngọt."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "candy",
          "find": "Find the candy.",
          "difficulty": 1
        },
        {
          "id": "food-noodles",
          "en": "noodles",
          "display": "Noodles",
          "vi": "mì",
          "emoji": "🍜",
          "riddle": "What long food do you eat in hot soup with chopsticks?",
          "riddleVi": "Món sợi dài nào con ăn trong nước dùng nóng bằng đũa?",
          "examples": [
            {
              "en": "I eat noodles for breakfast.",
              "vi": "Bữa sáng con ăn mì."
            },
            {
              "en": "The noodles are hot.",
              "vi": "Bát mì đang nóng."
            }
          ],
          "phonics": {
            "initial": "n",
            "chunks": null
          },
          "say": "noodles",
          "find": "Find the noodles.",
          "difficulty": 1
        },
        {
          "id": "food-ice-cream",
          "en": "ice cream",
          "display": "Ice cream",
          "vi": "kem",
          "emoji": "🍦",
          "riddle": "What cold, sweet treat melts in the sun?",
          "riddleVi": "Món ngọt mát lạnh nào tan ra dưới nắng?",
          "examples": [
            {
              "en": "I like ice cream.",
              "vi": "Con thích kem."
            },
            {
              "en": "The ice cream is cold.",
              "vi": "Kem thật mát."
            }
          ],
          "phonics": {
            "initial": "i",
            "chunks": null
          },
          "say": "ice cream",
          "find": "Find the ice cream.",
          "difficulty": 1
        },
        {
          "id": "food-chocolate",
          "en": "chocolate",
          "display": "Chocolate",
          "vi": "sô-cô-la",
          "emoji": "🍫",
          "riddle": "What brown, sweet treat comes in a bar?",
          "riddleVi": "Món ngọt màu nâu nào thường thành từng thanh?",
          "examples": [
            {
              "en": "I like chocolate.",
              "vi": "Con thích sô-cô-la."
            },
            {
              "en": "The chocolate is sweet.",
              "vi": "Sô-cô-la thật ngọt."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "chocolate",
          "find": "Find the chocolate.",
          "difficulty": 1
        },
        {
          "id": "food-cookie",
          "en": "cookie",
          "display": "Cookie",
          "vi": "bánh quy",
          "emoji": "🍪",
          "riddle": "What round, crunchy snack goes well with milk?",
          "riddleVi": "Chiếc bánh tròn giòn nào ăn cùng sữa rất ngon?",
          "examples": [
            {
              "en": "I eat a cookie.",
              "vi": "Con ăn một chiếc bánh quy."
            },
            {
              "en": "The cookie is round.",
              "vi": "Chiếc bánh quy hình tròn."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "cookie",
          "find": "Find the cookie.",
          "difficulty": 1
        },
        {
          "id": "food-lemon",
          "en": "lemon",
          "display": "Lemon",
          "vi": "quả chanh",
          "emoji": "🍋",
          "riddle": "Which yellow fruit is very sour?",
          "riddleVi": "Quả màu vàng nào chua ơi là chua?",
          "examples": [
            {
              "en": "The lemon is sour.",
              "vi": "Quả chanh thật chua."
            },
            {
              "en": "I drink lemon water.",
              "vi": "Con uống nước chanh."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": null
          },
          "say": "lemon",
          "find": "Find the lemon.",
          "difficulty": 2
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: I eat ... (Con ăn ...)",
          "level": 1,
          "examples": [
            {
              "en": "I eat an apple.",
              "vi": "Con ăn một quả táo.",
              "emoji": "🍎"
            },
            {
              "en": "I eat rice.",
              "vi": "Con ăn cơm.",
              "emoji": "🍚"
            }
          ]
        },
        {
          "title": "Mẫu 2: I drink ... (Con uống ...)",
          "level": 1,
          "examples": [
            {
              "en": "I drink milk.",
              "vi": "Con uống sữa.",
              "emoji": "🥛"
            },
            {
              "en": "I drink water.",
              "vi": "Con uống nước.",
              "emoji": "💧"
            }
          ]
        },
        {
          "title": "Mẫu 3: ... is sweet. (... thì ngọt.)",
          "level": 1,
          "examples": [
            {
              "en": "The cake is sweet.",
              "vi": "Cái bánh thì ngọt.",
              "emoji": "🍰"
            },
            {
              "en": "The candy is sweet.",
              "vi": "Cái kẹo thì ngọt.",
              "emoji": "🍬"
            }
          ]
        },
        {
          "title": "Mẫu 4: I like ... (Con thích ...)",
          "level": 1,
          "examples": [
            {
              "en": "I like pizza.",
              "vi": "Con thích pizza.",
              "emoji": "🍕"
            },
            {
              "en": "I like juice.",
              "vi": "Con thích nước ép.",
              "emoji": "🧃"
            }
          ]
        },
        {
          "title": "Mẫu 5: Do you like ...? (Con có thích ... không?)",
          "level": 2,
          "examples": [
            {
              "en": "Do you like meat?",
              "vi": "Con có thích thịt không?",
              "emoji": "🥩"
            },
            {
              "en": "Do you like grapes?",
              "vi": "Con có thích nho không?",
              "emoji": "🍇"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "I am hungry. I eat rice and meat. I have a bowl of hot soup. Dinner is yummy!",
          "vi": "Con đang đói. Con ăn cơm và thịt. Con có một bát súp nóng. Bữa tối thật ngon!",
          "level": 1
        },
        {
          "en": "I eat a red apple and a yellow banana. I like strawberries and grapes. Fruit is healthy.",
          "vi": "Con ăn một quả táo đỏ và một quả chuối vàng. Con thích dâu tây và nho. Trái cây thật tốt cho sức khỏe.",
          "level": 2
        },
        {
          "en": "I drink a glass of milk. I eat a small piece of sweet cake. I want a pink candy!",
          "vi": "Con uống một ly sữa. Con ăn một miếng bánh ngọt nhỏ. Con muốn một viên kẹo màu hồng!",
          "level": 1
        }
      ]
    },
    {
      "id": "vegetables-garden",
      "title": "Rau củ và khu vườn",
      "icon": "🥕",
      "olderOnly": false,
      "words": [
        {
          "id": "vegetables-garden-carrot",
          "en": "carrot",
          "display": "Carrot",
          "vi": "củ cà rốt",
          "emoji": "🥕",
          "riddle": "Which crunchy orange vegetable do rabbits love to eat?",
          "riddleVi": "Loại củ màu cam giòn ngọt nào các chú thỏ rất thích ăn?",
          "examples": [
            {
              "en": "Eat a carrot!",
              "vi": "Ăn cà rốt nào!"
            },
            {
              "en": "The carrot is orange.",
              "vi": "Củ cà rốt màu cam."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "carrot",
          "find": "Find the carrot.",
          "difficulty": 1
        },
        {
          "id": "vegetables-garden-potato",
          "en": "potato",
          "display": "Potato",
          "vi": "củ khoai tây",
          "emoji": "🥔",
          "riddle": "Which brown underground vegetable is used to make French fries?",
          "riddleVi": "Loại củ màu nâu mọc dưới đất nào được dùng làm khoai tây chiên?",
          "examples": [
            {
              "en": "I like potatoes.",
              "vi": "Con thích khoai tây."
            },
            {
              "en": "The potato is hot.",
              "vi": "Khoai tây đang nóng."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "potato",
          "find": "Find the potato.",
          "difficulty": 2
        },
        {
          "id": "vegetables-garden-tomato",
          "en": "tomato",
          "display": "Tomato",
          "vi": "quả cà chua",
          "emoji": "🍅",
          "riddle": "Which round juicy red vegetable is used to make ketchup?",
          "riddleVi": "Loại quả tròn màu đỏ mọng nào được dùng làm tương cà?",
          "examples": [
            {
              "en": "The tomato is red.",
              "vi": "Quả cà chua màu đỏ."
            },
            {
              "en": "This tomato is round.",
              "vi": "Quả cà chua này tròn."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "tomato",
          "find": "Find the tomato.",
          "difficulty": 1
        },
        {
          "id": "vegetables-garden-onion",
          "en": "onion",
          "display": "Onion",
          "vi": "củ hành tây",
          "emoji": "🧅",
          "riddle": "Which round vegetable can make your eyes cry when you cut it?",
          "riddleVi": "Loại củ tròn nào có thể làm mắt con cay xè khi cắt?",
          "examples": [
            {
              "en": "Mom cuts the onion.",
              "vi": "Mẹ cắt hành tây."
            },
            {
              "en": "The onion is white.",
              "vi": "Củ hành tây màu trắng."
            }
          ],
          "phonics": {
            "initial": "o",
            "chunks": null
          },
          "say": "onion",
          "find": "Find the onion.",
          "difficulty": 3
        },
        {
          "id": "vegetables-garden-corn",
          "en": "corn",
          "display": "Corn",
          "vi": "bắp ngô",
          "emoji": "🌽",
          "riddle": "Which sweet yellow vegetable grows with tiny kernels on a cob?",
          "riddleVi": "Loại rau củ màu vàng ngọt nào có nhiều hạt nhỏ mọc trên bắp?",
          "examples": [
            {
              "en": "The corn is yellow.",
              "vi": "Bắp ngô màu vàng."
            },
            {
              "en": "The corn is sweet.",
              "vi": "Ngô thật ngọt."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "corn",
          "find": "Find the corn.",
          "difficulty": 1
        },
        {
          "id": "vegetables-garden-cabbage",
          "en": "cabbage",
          "display": "Cabbage",
          "vi": "bắp cải",
          "emoji": "🥬",
          "riddle": "Which big round leafy green vegetable looks like a ball?",
          "riddleVi": "Loại rau xanh nhiều lá tròn lớn nào trông như một quả bóng?",
          "examples": [
            {
              "en": "The cabbage is green.",
              "vi": "Bắp cải màu xanh."
            },
            {
              "en": "Eat your cabbage!",
              "vi": "Ăn bắp cải đi con!"
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "cabbage",
          "find": "Find the cabbage.",
          "difficulty": 3
        },
        {
          "id": "vegetables-garden-broccoli",
          "en": "broccoli",
          "display": "Broccoli",
          "vi": "súp lơ xanh",
          "emoji": "🥦",
          "riddle": "Which healthy green vegetable looks like a tiny tree?",
          "riddleVi": "Loại rau màu xanh bổ dưỡng nào trông giống một cái cây tí hon?",
          "examples": [
            {
              "en": "I like broccoli.",
              "vi": "Con thích súp lơ xanh."
            },
            {
              "en": "The broccoli is green.",
              "vi": "Súp lơ màu xanh."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "broccoli",
          "find": "Find the broccoli.",
          "difficulty": 3
        },
        {
          "id": "vegetables-garden-pumpkin",
          "en": "pumpkin",
          "display": "Pumpkin",
          "vi": "quả bí ngô",
          "emoji": "🎃",
          "riddle": "Which big round orange vegetable is carved for Halloween?",
          "riddleVi": "Loại quả tròn to màu cam nào hay được khắc vào dịp Halloween?",
          "examples": [
            {
              "en": "This is a big pumpkin.",
              "vi": "Đây là một quả bí ngô to."
            },
            {
              "en": "The pumpkin is orange.",
              "vi": "Bí ngô màu cam."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "pumpkin",
          "find": "Find the pumpkin.",
          "difficulty": 3
        },
        {
          "id": "vegetables-garden-cucumber",
          "en": "cucumber",
          "display": "Cucumber",
          "vi": "quả dưa chuột",
          "emoji": "🥒",
          "riddle": "Which long green crunchy vegetable is great in salads?",
          "riddleVi": "Loại quả dài màu xanh giòn mát nào rất ngon khi trộn salad?",
          "examples": [
            {
              "en": "The cucumber is long.",
              "vi": "Quả dưa chuột thật dài."
            },
            {
              "en": "It is green.",
              "vi": "Nó màu xanh."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "cucumber",
          "find": "Find the cucumber.",
          "difficulty": 2
        },
        {
          "id": "vegetables-garden-mushroom",
          "en": "mushroom",
          "display": "Mushroom",
          "vi": "cây nấm",
          "emoji": "🍄",
          "riddle": "Which small forest food looks like a tiny umbrella?",
          "riddleVi": "Loại thực phẩm nhỏ trong rừng nào trông giống một chiếc ô tí hon?",
          "examples": [
            {
              "en": "The mushroom is small.",
              "vi": "Cây nấm thật nhỏ."
            },
            {
              "en": "Mushrooms grow in the forest.",
              "vi": "Nấm mọc trong rừng."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "mushroom",
          "find": "Find the mushroom.",
          "difficulty": 2
        },
        {
          "id": "vegetables-garden-flower",
          "en": "flower",
          "display": "Flower",
          "vi": "bông hoa",
          "emoji": "🌸",
          "riddle": "What colorful, sweet-smelling part blooms on a plant?",
          "riddleVi": "Bộ phận rực rỡ, thơm ngát nào nở trên cành cây?",
          "examples": [
            {
              "en": "This is a pretty flower.",
              "vi": "Đây là một bông hoa xinh."
            },
            {
              "en": "Smell the flower!",
              "vi": "Ngửi hoa nào!"
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "flower",
          "find": "Find the flower.",
          "difficulty": 1
        },
        {
          "id": "vegetables-garden-grass",
          "en": "grass",
          "display": "Grass",
          "vi": "cỏ",
          "emoji": "🌿",
          "riddle": "What soft green carpet covers the ground in a park?",
          "riddleVi": "Tấm thảm xanh mềm mại nào phủ kín mặt đất trong công viên?",
          "examples": [
            {
              "en": "The grass is green.",
              "vi": "Cỏ màu xanh."
            },
            {
              "en": "I sit on the grass.",
              "vi": "Con ngồi trên cỏ."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "grass",
          "find": "Find the grass.",
          "difficulty": 2
        },
        {
          "id": "vegetables-garden-leaf",
          "en": "leaf",
          "display": "Leaf",
          "vi": "chiếc lá",
          "emoji": "🍃",
          "riddle": "What flat green part grows on the branches of a tree?",
          "riddleVi": "Bộ phận dẹt màu xanh nào mọc trên các cành cây?",
          "examples": [
            {
              "en": "This is a green leaf.",
              "vi": "Đây là một chiếc lá xanh."
            },
            {
              "en": "The leaf falls down.",
              "vi": "Chiếc lá rơi xuống."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": [
              "l",
              "ea",
              "f"
            ]
          },
          "say": "leaf",
          "find": "Find the leaf.",
          "difficulty": 2
        },
        {
          "id": "vegetables-garden-seed",
          "en": "seed",
          "display": "Seed",
          "vi": "hạt giống",
          "emoji": "🌱",
          "riddle": "What tiny thing do you plant in soil to grow a new plant?",
          "riddleVi": "Vật nhỏ bé nào con gieo xuống đất để mọc thành cây mới?",
          "examples": [
            {
              "en": "Plant a seed!",
              "vi": "Gieo một hạt giống nào!"
            },
            {
              "en": "The seed is small.",
              "vi": "Hạt giống thật nhỏ."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "ee",
              "d"
            ]
          },
          "say": "seed",
          "find": "Find the seed.",
          "difficulty": 3
        },
        {
          "id": "vegetables-garden-tree",
          "en": "tree",
          "display": "Tree",
          "vi": "cái cây",
          "emoji": "🌳",
          "riddle": "What tall woody plant gives us shade and fruit?",
          "riddleVi": "Loài thực vật thân gỗ cao lớn nào cho chúng ta bóng mát và trái ngọt?",
          "examples": [
            {
              "en": "The tree is tall.",
              "vi": "Cái cây thật cao."
            },
            {
              "en": "I climb the tree.",
              "vi": "Con trèo lên cây."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": [
              "tr",
              "ee"
            ]
          },
          "say": "tree",
          "find": "Find the tree.",
          "difficulty": 1
        },
        {
          "id": "vegetables-garden-butterfly",
          "en": "butterfly",
          "display": "Butterfly",
          "vi": "con bướm",
          "emoji": "🦋",
          "riddle": "Which pretty insect with colorful wings flies over the flowers?",
          "riddleVi": "Con côn trùng xinh nào có đôi cánh nhiều màu, bay trên những bông hoa?",
          "examples": [
            {
              "en": "I see a butterfly.",
              "vi": "Con thấy một con bướm."
            },
            {
              "en": "The butterfly is on the flower.",
              "vi": "Con bướm đậu trên bông hoa."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "butterfly",
          "find": "Find the butterfly.",
          "difficulty": 1
        },
        {
          "id": "vegetables-garden-bee",
          "en": "bee",
          "display": "Bee",
          "vi": "con ong",
          "emoji": "🐝",
          "riddle": "Which yellow insect makes honey and says buzz?",
          "riddleVi": "Con côn trùng màu vàng nào làm mật và kêu vo ve?",
          "examples": [
            {
              "en": "The bee is on the flower.",
              "vi": "Con ong đậu trên bông hoa."
            },
            {
              "en": "Bees make honey.",
              "vi": "Ong làm ra mật ong."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": [
              "b",
              "ee"
            ]
          },
          "say": "bee",
          "find": "Find the bee.",
          "difficulty": 2
        },
        {
          "id": "vegetables-garden-snail",
          "en": "snail",
          "display": "Snail",
          "vi": "con ốc sên",
          "emoji": "🐌",
          "riddle": "Which slow animal carries its house on its back?",
          "riddleVi": "Con vật chậm chạp nào mang ngôi nhà trên lưng?",
          "examples": [
            {
              "en": "The snail is slow.",
              "vi": "Con ốc sên đi rất chậm."
            },
            {
              "en": "I see a snail in the garden.",
              "vi": "Con thấy một con ốc sên trong vườn."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "sn",
              "ai",
              "l"
            ]
          },
          "say": "snail",
          "find": "Find the snail.",
          "difficulty": 2
        },
        {
          "id": "vegetables-garden-sunflower",
          "en": "sunflower",
          "display": "Sunflower",
          "vi": "hoa hướng dương",
          "emoji": "🌻",
          "riddle": "Which tall yellow flower looks at the sun?",
          "riddleVi": "Bông hoa vàng cao nào luôn hướng về mặt trời?",
          "examples": [
            {
              "en": "The sunflower is tall.",
              "vi": "Cây hướng dương thật cao."
            },
            {
              "en": "I like sunflowers.",
              "vi": "Con thích hoa hướng dương."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "sunflower",
          "find": "Find the sunflower.",
          "difficulty": 2
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: Eat your ... (Hãy ăn ... nhé)",
          "level": 1,
          "examples": [
            {
              "en": "Eat your carrot.",
              "vi": "Ăn cà rốt đi con.",
              "emoji": "🥕"
            },
            {
              "en": "Eat your broccoli.",
              "vi": "Ăn súp lơ đi con.",
              "emoji": "🥦"
            }
          ]
        },
        {
          "title": "Mẫu 2: The ... is green. (... có màu xanh.)",
          "level": 1,
          "examples": [
            {
              "en": "The leaf is green.",
              "vi": "Chiếc lá màu xanh.",
              "emoji": "🍃"
            },
            {
              "en": "The grass is green.",
              "vi": "Cỏ màu xanh lá.",
              "emoji": "🌿"
            }
          ]
        },
        {
          "title": "Mẫu 3: I see a ... (Con thấy một ...)",
          "level": 1,
          "examples": [
            {
              "en": "I see a flower.",
              "vi": "Con thấy một bông hoa.",
              "emoji": "🌸"
            },
            {
              "en": "I see a butterfly.",
              "vi": "Con thấy một con bướm.",
              "emoji": "🦋"
            }
          ]
        },
        {
          "title": "Mẫu 4: Do you like ...? (Con có thích ... không?)",
          "level": 2,
          "examples": [
            {
              "en": "Do you like tomatoes?",
              "vi": "Con có thích cà chua không?",
              "emoji": "🍅"
            },
            {
              "en": "Do you like corn?",
              "vi": "Con có thích ngô không?",
              "emoji": "🌽"
            }
          ]
        },
        {
          "title": "Mẫu 5: Plant a ... (Gieo một ...)",
          "level": 1,
          "examples": [
            {
              "en": "Plant a seed.",
              "vi": "Gieo một hạt giống.",
              "emoji": "🌱"
            },
            {
              "en": "Plant a flower.",
              "vi": "Trồng một bông hoa.",
              "emoji": "🌸"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "Grandmother has a garden. She plants seeds in it. The sun is hot and the rain is good for plants.",
          "vi": "Bà có một khu vườn. Bà gieo hạt xuống đất. Mặt trời nóng và mưa rất tốt cho cây cối.",
          "level": 2
        },
        {
          "en": "In the garden, I see a red tomato and an orange carrot. I see a pretty butterfly on a leaf. I love the garden!",
          "vi": "Trong vườn, con thấy cà chua đỏ và cà rốt cam. Con thấy một con bướm xinh trên lá. Con yêu khu vườn!",
          "level": 1
        },
        {
          "en": "Eat your vegetables! Corn is sweet and potato is yummy. Broccoli and cabbage make you strong and healthy.",
          "vi": "Hãy ăn rau củ nào! Ngô rất ngọt và khoai tây thật ngon. Súp lơ và bắp cải giúp con mạnh khỏe.",
          "level": 2
        }
      ]
    },
    {
      "id": "toys",
      "title": "Đồ chơi và sân chơi",
      "icon": "🧸",
      "olderOnly": false,
      "words": [
        {
          "id": "toys-robot",
          "en": "robot",
          "display": "Robot",
          "vi": "người máy",
          "emoji": "🤖",
          "riddle": "Which metal toy can walk and talk like a machine?",
          "riddleVi": "Món đồ chơi bằng kim loại nào có thể đi lại và nói chuyện như máy móc?",
          "examples": [
            {
              "en": "My robot can walk.",
              "vi": "Người máy của con biết đi."
            },
            {
              "en": "I have a cool robot.",
              "vi": "Con có một người máy rất ngầu."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "robot",
          "find": "Find the robot.",
          "difficulty": 1
        },
        {
          "id": "toys-doll",
          "en": "doll",
          "display": "Doll",
          "vi": "búp bê",
          "emoji": "🪆",
          "riddle": "Which toy looks like a little girl or baby?",
          "riddleVi": "Món đồ chơi nào trông giống một cô bé hoặc em bé?",
          "examples": [
            {
              "en": "The doll is pretty.",
              "vi": "Búp bê thật xinh."
            },
            {
              "en": "Play with a doll.",
              "vi": "Chơi với búp bê nào."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": null
          },
          "say": "doll",
          "find": "Find the doll.",
          "difficulty": 1
        },
        {
          "id": "toys-blocks",
          "en": "blocks",
          "display": "Blocks",
          "vi": "khối xếp hình",
          "emoji": "🧱",
          "riddle": "Which colorful square toys do you stack to build a tower?",
          "riddleVi": "Những khối đồ chơi vuông nhiều màu nào con xếp chồng để xây tháp?",
          "examples": [
            {
              "en": "I build a tower with blocks.",
              "vi": "Con xếp một tòa tháp bằng khối xếp hình."
            },
            {
              "en": "The blocks are colorful.",
              "vi": "Những khối xếp hình có nhiều màu."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "blocks",
          "find": "Find the blocks.",
          "difficulty": 2
        },
        {
          "id": "toys-puzzle",
          "en": "puzzle",
          "display": "Puzzle",
          "vi": "trò ghép tranh",
          "emoji": "🧩",
          "riddle": "Which game asks you to fit small pieces into a picture?",
          "riddleVi": "Trò chơi nào yêu cầu con ghép các mảnh nhỏ thành một bức tranh?",
          "examples": [
            {
              "en": "This puzzle is fun.",
              "vi": "Trò ghép tranh này rất vui."
            },
            {
              "en": "Let's do the puzzle!",
              "vi": "Cùng ghép tranh nào!"
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "puzzle",
          "find": "Find the puzzle.",
          "difficulty": 2
        },
        {
          "id": "toys-ball",
          "en": "ball",
          "display": "Ball",
          "vi": "quả bóng",
          "emoji": "⚽",
          "riddle": "Which round toy can you kick, throw, and bounce?",
          "riddleVi": "Món đồ chơi tròn nào con có thể đá, ném và đập nảy?",
          "examples": [
            {
              "en": "Kick the ball!",
              "vi": "Đá bóng nào!"
            },
            {
              "en": "The ball is round.",
              "vi": "Quả bóng hình tròn."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": [
              "b",
              "a",
              "ll"
            ]
          },
          "say": "ball",
          "find": "Find the ball.",
          "difficulty": 1
        },
        {
          "id": "toys-kite",
          "en": "kite",
          "display": "Kite",
          "vi": "cái diều",
          "emoji": "🪁",
          "riddle": "Which toy flies high in the windy sky on a string?",
          "riddleVi": "Món đồ chơi nào bay cao trên bầu trời lộng gió nhờ một sợi dây?",
          "examples": [
            {
              "en": "Fly a kite.",
              "vi": "Thả diều nào."
            },
            {
              "en": "The kite is high.",
              "vi": "Cái diều bay cao."
            }
          ],
          "phonics": {
            "initial": "k",
            "chunks": [
              "k",
              "i",
              "t",
              "e"
            ]
          },
          "say": "kite",
          "find": "Find the kite.",
          "difficulty": 2
        },
        {
          "id": "toys-teddy-bear",
          "en": "teddy bear",
          "display": "Teddy bear",
          "vi": "gấu bông",
          "emoji": "🧸",
          "riddle": "Which soft furry toy animal do kids hug in bed?",
          "riddleVi": "Thú nhồi bông mềm mại nào các bạn nhỏ hay ôm đi ngủ?",
          "examples": [
            {
              "en": "I hug my teddy bear.",
              "vi": "Con ôm gấu bông."
            },
            {
              "en": "My teddy bear is soft.",
              "vi": "Gấu bông của con thật mềm."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "teddy bear",
          "find": "Find the teddy bear.",
          "difficulty": 1
        },
        {
          "id": "toys-yo-yo",
          "en": "yo-yo",
          "display": "Yo-yo",
          "vi": "con yo-yo",
          "emoji": "🪀",
          "riddle": "Which round toy goes up and down on a string?",
          "riddleVi": "Món đồ chơi tròn nào chạy lên chạy xuống theo một sợi dây?",
          "examples": [
            {
              "en": "Spin the yo-yo.",
              "vi": "Quay yo-yo nào."
            },
            {
              "en": "I like my yo-yo.",
              "vi": "Con thích yo-yo."
            }
          ],
          "phonics": {
            "initial": "y",
            "chunks": null
          },
          "say": "yo yo",
          "find": "Find the yo-yo.",
          "difficulty": 3
        },
        {
          "id": "toys-slide",
          "en": "slide",
          "display": "Slide",
          "vi": "cầu trượt",
          "emoji": "🛝",
          "riddle": "What playground ride do you climb up and slip down?",
          "riddleVi": "Trò chơi nào ở sân chơi mà con trèo lên rồi trượt xuống?",
          "examples": [
            {
              "en": "I go down the slide.",
              "vi": "Con trượt cầu trượt xuống."
            },
            {
              "en": "The slide is big.",
              "vi": "Cầu trượt thật to."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "slide",
          "find": "Find the slide.",
          "difficulty": 1
        },
        {
          "id": "toys-sandbox",
          "en": "sandbox",
          "display": "Sandbox",
          "vi": "hố cát",
          "emoji": "🪣",
          "riddle": "Where do you dig in the sand and make castles?",
          "riddleVi": "Con đào cát và xây lâu đài ở đâu?",
          "examples": [
            {
              "en": "I play in the sandbox.",
              "vi": "Con chơi trong hố cát."
            },
            {
              "en": "I need a bucket.",
              "vi": "Con cần một cái xô."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "sandbox",
          "find": "Find the sandbox.",
          "difficulty": 2
        },
        {
          "id": "toys-jump-rope",
          "en": "jump rope",
          "display": "Jump rope",
          "vi": "dây nhảy",
          "emoji": "🪢",
          "riddle": "What long string do you hop over again and again?",
          "riddleVi": "Sợi dây dài nào con quay và nhảy qua liên tục?",
          "examples": [
            {
              "en": "Let's jump rope!",
              "vi": "Cùng nhảy dây nào!"
            },
            {
              "en": "I can jump rope.",
              "vi": "Con biết nhảy dây."
            }
          ],
          "phonics": {
            "initial": "j",
            "chunks": null
          },
          "say": "jump rope",
          "find": "Find the jump rope.",
          "difficulty": 3
        },
        {
          "id": "toys-hide-and-seek",
          "en": "hide and seek",
          "display": "Hide and seek",
          "vi": "trốn tìm",
          "emoji": "🫣",
          "riddle": "In which game does one child count while others find secret spots?",
          "riddleVi": "Trong trò chơi nào một bạn đếm số còn các bạn khác tìm chỗ nấp bí mật?",
          "examples": [
            {
              "en": "Let's play hide and seek!",
              "vi": "Cùng chơi trốn tìm nào!"
            },
            {
              "en": "I hide here. Find me!",
              "vi": "Con trốn ở đây. Tìm con đi!"
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "hide and seek",
          "find": "Find hide and seek.",
          "difficulty": 3
        },
        {
          "id": "toys-balloon",
          "en": "balloon",
          "display": "Balloon",
          "vi": "bóng bay",
          "emoji": "🎈",
          "riddle": "What colorful air-filled toy floats and can pop?",
          "riddleVi": "Món đồ chơi nhiều màu bơm đầy hơi nào bay lơ lửng và có thể nổ?",
          "examples": [
            {
              "en": "I have a red balloon.",
              "vi": "Con có một quả bóng bay đỏ."
            },
            {
              "en": "Don't pop it!",
              "vi": "Đừng làm nó nổ nhé!"
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "balloon",
          "find": "Find the balloon.",
          "difficulty": 1
        },
        {
          "id": "toys-drum",
          "en": "drum",
          "display": "Drum",
          "vi": "cái trống",
          "emoji": "🥁",
          "riddle": "What round musical toy do you hit with sticks to make a beat?",
          "riddleVi": "Nhạc cụ đồ chơi hình tròn nào con dùng dùi gõ để tạo nhịp?",
          "examples": [
            {
              "en": "Beat the drum.",
              "vi": "Đánh trống nào."
            },
            {
              "en": "The drum is loud.",
              "vi": "Tiếng trống thật to."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": [
              "d",
              "r",
              "u",
              "m"
            ]
          },
          "say": "drum",
          "find": "Find the drum.",
          "difficulty": 2
        },
        {
          "id": "toys-guitar",
          "en": "guitar",
          "display": "Guitar",
          "vi": "đàn ghi-ta",
          "emoji": "🎸",
          "riddle": "What musical instrument has strings that you strum?",
          "riddleVi": "Nhạc cụ nào có các dây đàn để con gảy?",
          "examples": [
            {
              "en": "Play the guitar.",
              "vi": "Chơi ghi-ta nào."
            },
            {
              "en": "I like music.",
              "vi": "Con thích âm nhạc."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "guitar",
          "find": "Find the guitar.",
          "difficulty": 2
        },
        {
          "id": "toys-music",
          "en": "music",
          "display": "Music",
          "vi": "âm nhạc",
          "emoji": "🎵",
          "riddle": "What pleasant sound do you hear when people sing or play instruments?",
          "riddleVi": "Âm thanh du dương gì con nghe thấy khi mọi người hát hoặc chơi nhạc cụ?",
          "examples": [
            {
              "en": "I listen to music.",
              "vi": "Con nghe nhạc."
            },
            {
              "en": "I love this music.",
              "vi": "Con rất thích bản nhạc này."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "music",
          "find": "Find music.",
          "difficulty": 2
        },
        {
          "id": "toys-bubbles",
          "en": "bubbles",
          "display": "Bubbles",
          "vi": "bong bóng",
          "emoji": "🫧",
          "riddle": "What round, shiny balls do you blow with soap and water?",
          "riddleVi": "Những quả cầu tròn óng ánh nào con thổi ra từ xà phòng và nước?",
          "examples": [
            {
              "en": "I blow bubbles.",
              "vi": "Con thổi bong bóng."
            },
            {
              "en": "The bubbles are pretty.",
              "vi": "Bong bóng thật xinh."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "bubbles",
          "find": "Find the bubbles.",
          "difficulty": 1
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: I play with ... (Con chơi với ...)",
          "level": 1,
          "examples": [
            {
              "en": "I play with a robot.",
              "vi": "Con chơi với người máy.",
              "emoji": "🤖"
            },
            {
              "en": "I play with a doll.",
              "vi": "Con chơi với búp bê.",
              "emoji": "🪆"
            }
          ]
        },
        {
          "title": "Mẫu 2: I like the ... (Con thích cái ...)",
          "level": 1,
          "examples": [
            {
              "en": "I like the slide.",
              "vi": "Con thích cầu trượt.",
              "emoji": "🛝"
            },
            {
              "en": "I like the sandbox.",
              "vi": "Con thích hố cát.",
              "emoji": "🪣"
            }
          ]
        },
        {
          "title": "Mẫu 3: Let's play ... (Chúng mình cùng chơi ...)",
          "level": 1,
          "examples": [
            {
              "en": "Let's play hide and seek.",
              "vi": "Cùng chơi trốn tìm nhé.",
              "emoji": "🫣"
            },
            {
              "en": "Let's play football.",
              "vi": "Cùng chơi đá bóng nhé.",
              "emoji": "⚽"
            }
          ]
        },
        {
          "title": "Mẫu 4: Can you ...? (Con có thể ... không?)",
          "level": 2,
          "examples": [
            {
              "en": "Can you fly a kite?",
              "vi": "Con có biết thả diều không?",
              "emoji": "🪁"
            },
            {
              "en": "Can you jump rope?",
              "vi": "Con có biết nhảy dây không?",
              "emoji": "🪢"
            }
          ]
        },
        {
          "title": "Mẫu 5: The ... is ... (Cái ... thì ...)",
          "level": 1,
          "examples": [
            {
              "en": "The balloon is red.",
              "vi": "Quả bóng bay màu đỏ.",
              "emoji": "🎈"
            },
            {
              "en": "The teddy bear is soft.",
              "vi": "Con gấu bông thật mềm.",
              "emoji": "🧸"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "Bul has many toys. Bul hugs Milo the bear, and Siro builds a tall house with blocks. Cola the bear sits and watches. What a fun day!",
          "vi": "Bul có nhiều đồ chơi. Bul ôm gấu Milo, còn anh Siro xếp một ngôi nhà cao bằng khối xếp hình. Gấu Cola ngồi xem hai anh em chơi. Một ngày thật vui!",
          "level": 2
        },
        {
          "en": "Let's go to the playground! I go down the slide and play in the sandbox. I kick the ball and fly a red kite. Playing is fun!",
          "vi": "Cùng ra sân chơi nào! Con trượt cầu trượt và chơi trong hố cát. Con đá bóng và thả một cái diều đỏ. Vui chơi thật là thích!",
          "level": 1
        },
        {
          "en": "I play with my friends. We play hide and seek in the park. We jump rope and listen to happy music. We are very happy.",
          "vi": "Con chơi với các bạn. Chúng con chơi trốn tìm trong công viên. Chúng con nhảy dây và nghe nhạc vui vẻ. Chúng con rất hạnh phúc.",
          "level": 2
        }
      ]
    },
    {
      "id": "clothes",
      "title": "Quần áo",
      "icon": "👕",
      "olderOnly": false,
      "words": [
        {
          "id": "clothes-t-shirt",
          "en": "t-shirt",
          "display": "T-shirt",
          "vi": "áo phông",
          "emoji": "👕",
          "riddle": "What light short-sleeved top do you wear in summer?",
          "riddleVi": "Chiếc áo cộc tay mỏng nhẹ nào con thường mặc vào mùa hè?",
          "examples": [
            {
              "en": "I wear a T-shirt.",
              "vi": "Con mặc áo phông."
            },
            {
              "en": "My T-shirt is blue.",
              "vi": "Áo phông của con màu xanh."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "tee shirt",
          "find": "Find the T-shirt.",
          "difficulty": 1
        },
        {
          "id": "clothes-shorts",
          "en": "shorts",
          "display": "Shorts",
          "vi": "quần cộc",
          "emoji": "🩳",
          "riddle": "What short bottoms keep your legs cool on hot days?",
          "riddleVi": "Chiếc quần ngắn nào giúp chân con mát mẻ vào những ngày nóng?",
          "examples": [
            {
              "en": "I like shorts.",
              "vi": "Con thích quần cộc."
            },
            {
              "en": "Wear your shorts.",
              "vi": "Mặc quần cộc vào con."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "shorts",
          "find": "Find the shorts.",
          "difficulty": 1
        },
        {
          "id": "clothes-pants",
          "en": "pants",
          "display": "Pants",
          "vi": "quần dài",
          "emoji": "👖",
          "riddle": "What long clothing covers both of your legs?",
          "riddleVi": "Chiếc quần dài nào che phủ cả hai chân của con?",
          "examples": [
            {
              "en": "These pants are long.",
              "vi": "Chiếc quần này dài."
            },
            {
              "en": "Put on your pants!",
              "vi": "Mặc quần dài vào nào!"
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "pants",
          "find": "Find the pants.",
          "difficulty": 2
        },
        {
          "id": "clothes-dress",
          "en": "dress",
          "display": "Dress",
          "vi": "cái váy",
          "emoji": "👗",
          "riddle": "What one-piece outfit do girls often wear to a party?",
          "riddleVi": "Bộ trang phục liền thân nào các bạn gái thường mặc đi tiệc?",
          "examples": [
            {
              "en": "This is a pretty dress.",
              "vi": "Đây là một cái váy xinh."
            },
            {
              "en": "She wears a dress.",
              "vi": "Bạn ấy mặc một cái váy."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": [
              "d",
              "r",
              "e",
              "ss"
            ]
          },
          "say": "dress",
          "find": "Find the dress.",
          "difficulty": 1
        },
        {
          "id": "clothes-hat",
          "en": "hat",
          "display": "Hat",
          "vi": "cái mũ",
          "emoji": "👒",
          "riddle": "What wide-brimmed item do you wear on your head for shade?",
          "riddleVi": "Vật có vành rộng nào con đội trên đầu để che nắng?",
          "examples": [
            {
              "en": "Put on your hat!",
              "vi": "Đội mũ vào nào!"
            },
            {
              "en": "This is a sun hat.",
              "vi": "Đây là mũ che nắng."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": [
              "h",
              "a",
              "t"
            ]
          },
          "say": "hat",
          "find": "Find the hat.",
          "difficulty": 1
        },
        {
          "id": "clothes-cap",
          "en": "cap",
          "display": "Cap",
          "vi": "mũ lưỡi trai",
          "emoji": "🧢",
          "riddle": "What sporty headwear has a visor in the front?",
          "riddleVi": "Loại mũ thể thao nào có phần lưỡi che nắng ở phía trước?",
          "examples": [
            {
              "en": "I have a cool cap.",
              "vi": "Con có một cái mũ lưỡi trai rất ngầu."
            },
            {
              "en": "I wear a cap.",
              "vi": "Con đội mũ lưỡi trai."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": [
              "c",
              "a",
              "p"
            ]
          },
          "say": "cap",
          "find": "Find the cap.",
          "difficulty": 2
        },
        {
          "id": "clothes-shoes",
          "en": "shoes",
          "display": "Shoes",
          "vi": "đôi giày",
          "emoji": "👟",
          "riddle": "What pair do you put on your feet before walking outside?",
          "riddleVi": "Đôi gì con xỏ vào chân trước khi bước ra ngoài?",
          "examples": [
            {
              "en": "Tie your shoes!",
              "vi": "Buộc dây giày nào!"
            },
            {
              "en": "My shoes are new.",
              "vi": "Giày của con còn mới."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "shoes",
          "find": "Find the shoes.",
          "difficulty": 1
        },
        {
          "id": "clothes-socks",
          "en": "socks",
          "display": "Socks",
          "vi": "đôi tất",
          "emoji": "🧦",
          "riddle": "What soft pair do you wear inside your shoes to keep feet warm?",
          "riddleVi": "Đôi gì mềm mại con đi bên trong giày để giữ ấm bàn chân?",
          "examples": [
            {
              "en": "My socks are warm.",
              "vi": "Tất của con thật ấm."
            },
            {
              "en": "Put on your socks!",
              "vi": "Đi tất vào nào!"
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "o",
              "ck",
              "s"
            ]
          },
          "say": "socks",
          "find": "Find the socks.",
          "difficulty": 1
        },
        {
          "id": "clothes-jacket",
          "en": "jacket",
          "display": "Jacket",
          "vi": "áo khoác",
          "emoji": "🧥",
          "riddle": "What light outer layer do you zip up when it is cool?",
          "riddleVi": "Chiếc áo khoác ngoài mỏng nhẹ nào con kéo khóa khi trời se lạnh?",
          "examples": [
            {
              "en": "Take your jacket!",
              "vi": "Lấy áo khoác đi con!"
            },
            {
              "en": "My jacket is blue.",
              "vi": "Áo khoác của con màu xanh."
            }
          ],
          "phonics": {
            "initial": "j",
            "chunks": null
          },
          "say": "jacket",
          "find": "Find the jacket.",
          "difficulty": 2
        },
        {
          "id": "clothes-scarf",
          "en": "scarf",
          "display": "Scarf",
          "vi": "khăn quàng cổ",
          "emoji": "🧣",
          "riddle": "What long warm cloth do you wrap around your neck?",
          "riddleVi": "Chiếc khăn dài ấm áp nào con quàng quanh cổ?",
          "examples": [
            {
              "en": "Wear a scarf!",
              "vi": "Quàng khăn vào nào!"
            },
            {
              "en": "The scarf is long.",
              "vi": "Chiếc khăn thật dài."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "scarf",
          "find": "Find the scarf.",
          "difficulty": 3
        },
        {
          "id": "clothes-gloves",
          "en": "gloves",
          "display": "Gloves",
          "vi": "găng tay",
          "emoji": "🧤",
          "riddle": "What pair do you put on your hands to keep your fingers warm?",
          "riddleVi": "Đôi gì con đeo vào tay để giữ ấm cho các ngón tay?",
          "examples": [
            {
              "en": "My hands are warm.",
              "vi": "Tay con thật ấm."
            },
            {
              "en": "Put on your gloves!",
              "vi": "Đeo găng tay vào nào!"
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "gloves",
          "find": "Find the gloves.",
          "difficulty": 3
        },
        {
          "id": "clothes-boots",
          "en": "boots",
          "display": "Boots",
          "vi": "đôi ủng",
          "emoji": "👢",
          "riddle": "What tall waterproof footwear do you wear in puddles or snow?",
          "riddleVi": "Đôi giày cao cổ chống nước nào con đi khi lội vũng nước hoặc đi tuyết?",
          "examples": [
            {
              "en": "These are my rain boots.",
              "vi": "Đây là ủng đi mưa của con."
            },
            {
              "en": "Put on your boots!",
              "vi": "Đi ủng vào nào!"
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "boots",
          "find": "Find the boots.",
          "difficulty": 2
        },
        {
          "id": "clothes-glasses",
          "en": "glasses",
          "display": "Glasses",
          "vi": "kính mắt",
          "emoji": "👓",
          "riddle": "What do you wear on your eyes to see clearly?",
          "riddleVi": "Con đeo cái gì lên mắt để nhìn rõ hơn?",
          "examples": [
            {
              "en": "I need my glasses.",
              "vi": "Con cần kính của con."
            },
            {
              "en": "These are sunglasses.",
              "vi": "Đây là kính râm."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "glasses",
          "find": "Find the glasses.",
          "difficulty": 2
        },
        {
          "id": "clothes-watch",
          "en": "watch",
          "display": "Watch",
          "vi": "đồng hồ đeo tay",
          "emoji": "⌚",
          "riddle": "What small timepiece do you wear on your wrist?",
          "riddleVi": "Vật xem giờ nhỏ xinh nào con đeo trên cổ tay?",
          "examples": [
            {
              "en": "Look at the watch.",
              "vi": "Nhìn đồng hồ này."
            },
            {
              "en": "What time is it?",
              "vi": "Mấy giờ rồi?"
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "watch",
          "find": "Find the watch.",
          "difficulty": 3
        },
        {
          "id": "clothes-ring",
          "en": "ring",
          "display": "Ring",
          "vi": "cái nhẫn",
          "emoji": "💍",
          "riddle": "What small shiny circle of jewelry do you wear on a finger?",
          "riddleVi": "Vòng trang sức nhỏ lấp lánh nào con đeo trên ngón tay?",
          "examples": [
            {
              "en": "This is a gold ring.",
              "vi": "Đây là một cái nhẫn vàng."
            },
            {
              "en": "The ring is small.",
              "vi": "Cái nhẫn thật nhỏ."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "ring",
          "find": "Find the ring.",
          "difficulty": 3
        },
        {
          "id": "clothes-umbrella",
          "en": "umbrella",
          "display": "Umbrella",
          "vi": "cái ô",
          "emoji": "☂️",
          "riddle": "What do you hold open over your head to stay dry in the rain?",
          "riddleVi": "Vật gì con bật mở che trên đầu để không bị ướt khi trời mưa?",
          "examples": [
            {
              "en": "Open the umbrella!",
              "vi": "Mở ô ra nào!"
            },
            {
              "en": "I stand under the umbrella.",
              "vi": "Con đứng dưới ô."
            }
          ],
          "phonics": {
            "initial": "u",
            "chunks": null
          },
          "say": "umbrella",
          "find": "Find the umbrella.",
          "difficulty": 2
        },
        {
          "id": "clothes-raincoat",
          "en": "raincoat",
          "display": "Raincoat",
          "vi": "áo mưa",
          "emoji": "🧥🌧️",
          "riddle": "What waterproof clothing do you wear so you do not get wet?",
          "riddleVi": "Bộ quần áo chống thấm nước nào con mặc để không bị ướt mưa?",
          "examples": [
            {
              "en": "Put on your raincoat!",
              "vi": "Mặc áo mưa vào nào!"
            },
            {
              "en": "My raincoat is yellow.",
              "vi": "Áo mưa của con màu vàng."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "raincoat",
          "find": "Find the raincoat.",
          "difficulty": 2
        },
        {
          "id": "clothes-helmet",
          "en": "helmet",
          "display": "Helmet",
          "vi": "mũ bảo hiểm",
          "emoji": "🪖",
          "riddle": "What hard hat do you wear on a motorbike to keep your head safe?",
          "riddleVi": "Chiếc mũ cứng nào con đội khi đi xe máy để bảo vệ đầu?",
          "examples": [
            {
              "en": "Put on your helmet!",
              "vi": "Đội mũ bảo hiểm vào nào!"
            },
            {
              "en": "My helmet is red.",
              "vi": "Mũ bảo hiểm của con màu đỏ."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "helmet",
          "find": "Find the helmet.",
          "difficulty": 2
        },
        {
          "id": "clothes-sandals",
          "en": "sandals",
          "display": "Sandals",
          "vi": "đôi dép",
          "emoji": "🩴",
          "riddle": "What open shoes do you wear on hot days?",
          "riddleVi": "Đôi gì hở ngón con đi vào những ngày nóng?",
          "examples": [
            {
              "en": "I wear my sandals.",
              "vi": "Con đi dép."
            },
            {
              "en": "My sandals are blue.",
              "vi": "Dép của con màu xanh."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "sandals",
          "find": "Find the sandals.",
          "difficulty": 1
        },
        {
          "id": "clothes-sunglasses",
          "en": "sunglasses",
          "display": "Sunglasses",
          "vi": "kính râm",
          "emoji": "🕶️",
          "riddle": "What dark glasses keep the sun out of your eyes?",
          "riddleVi": "Chiếc kính tối màu nào che nắng cho mắt con?",
          "examples": [
            {
              "en": "I wear sunglasses at the beach.",
              "vi": "Ở bãi biển con đeo kính râm."
            },
            {
              "en": "These sunglasses are cool.",
              "vi": "Chiếc kính râm này rất ngầu."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "sunglasses",
          "find": "Find the sunglasses.",
          "difficulty": 2
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: I wear ... (Con mặc/đội/đi ...)",
          "level": 1,
          "examples": [
            {
              "en": "I wear a T-shirt.",
              "vi": "Con mặc áo phông.",
              "emoji": "👕"
            },
            {
              "en": "I wear shoes.",
              "vi": "Con đi giày.",
              "emoji": "👟"
            }
          ]
        },
        {
          "title": "Mẫu 2: Put on your ... (Hãy mặc ... vào)",
          "level": 1,
          "examples": [
            {
              "en": "Put on your hat.",
              "vi": "Hãy đội mũ vào.",
              "emoji": "👒"
            },
            {
              "en": "Put on your socks.",
              "vi": "Hãy đi tất vào.",
              "emoji": "🧦"
            }
          ]
        },
        {
          "title": "Mẫu 3: Take off your ... (Hãy cởi ... ra)",
          "level": 1,
          "examples": [
            {
              "en": "Take off your jacket.",
              "vi": "Hãy cởi áo khoác ra.",
              "emoji": "🧥"
            },
            {
              "en": "Take off your shoes.",
              "vi": "Hãy cởi giày ra.",
              "emoji": "👟"
            }
          ]
        },
        {
          "title": "Mẫu 4: I like my ... (Con thích ... của con)",
          "level": 1,
          "examples": [
            {
              "en": "I like my new cap.",
              "vi": "Con thích cái mũ mới.",
              "emoji": "🧢"
            },
            {
              "en": "I like my pink dress.",
              "vi": "Con thích cái váy hồng.",
              "emoji": "👗"
            }
          ]
        },
        {
          "title": "Mẫu 5: Do you have a ...? (Con có ... không?)",
          "level": 2,
          "examples": [
            {
              "en": "Do you have an umbrella?",
              "vi": "Con có ô không?",
              "emoji": "☂️"
            },
            {
              "en": "Do you have a watch?",
              "vi": "Con có đồng hồ không?",
              "emoji": "⌚"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "I wake up and get dressed. I wear a blue T-shirt and long pants. I put on my socks and shoes. I am ready for school!",
          "vi": "Con thức dậy và mặc đồ. Con mặc áo phông xanh và quần dài. Con đi tất và đi giày. Con đã sẵn sàng đi học!",
          "level": 1
        },
        {
          "en": "It is cold today. I wear a warm jacket. I put on my scarf and gloves. I also wear my boots.",
          "vi": "Hôm nay trời lạnh. Con mặc áo khoác ấm. Con quàng khăn và đeo găng tay. Con cũng đi đôi ủng nữa.",
          "level": 2
        },
        {
          "en": "The sun is bright. I wear a hat and sunglasses. If it rains, I wear a raincoat and use my umbrella. I have a nice watch.",
          "vi": "Mặt trời tỏa sáng. Con đội mũ và đeo kính râm. Nếu trời mưa, con mặc áo mưa và dùng ô. Con có một chiếc đồng hồ đẹp.",
          "level": 2
        }
      ]
    },
    {
      "id": "home",
      "title": "Ngôi nhà",
      "icon": "🏠",
      "olderOnly": false,
      "words": [
        {
          "id": "home-bed",
          "en": "bed",
          "display": "Bed",
          "vi": "cái giường",
          "emoji": "🛏️",
          "riddle": "What soft piece of furniture do you lie on to sleep at night?",
          "riddleVi": "Đồ nội thất êm ái nào con nằm lên để ngủ vào ban đêm?",
          "examples": [
            {
              "en": "I sleep in my bed.",
              "vi": "Con ngủ trên giường."
            },
            {
              "en": "My bed is soft.",
              "vi": "Giường của con thật êm."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": [
              "b",
              "e",
              "d"
            ]
          },
          "say": "bed",
          "find": "Find the bed.",
          "difficulty": 1
        },
        {
          "id": "home-door",
          "en": "door",
          "display": "Door",
          "vi": "cánh cửa",
          "emoji": "🚪",
          "riddle": "What do you open and close to enter a room?",
          "riddleVi": "Vật gì con mở ra và đóng lại để bước vào một căn phòng?",
          "examples": [
            {
              "en": "Open the door.",
              "vi": "Mở cửa ra."
            },
            {
              "en": "Close the door.",
              "vi": "Đóng cửa lại."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": null
          },
          "say": "door",
          "find": "Find the door.",
          "difficulty": 1
        },
        {
          "id": "home-window",
          "en": "window",
          "display": "Window",
          "vi": "cửa sổ",
          "emoji": "🪟",
          "riddle": "What glass opening in the wall lets you look outside?",
          "riddleVi": "Ô kính nào trên tường giúp con nhìn ra bên ngoài?",
          "examples": [
            {
              "en": "Look out of the window!",
              "vi": "Nhìn ra cửa sổ nào!"
            },
            {
              "en": "The window is clean.",
              "vi": "Cửa sổ thật sạch."
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "window",
          "find": "Find the window.",
          "difficulty": 1
        },
        {
          "id": "home-chair",
          "en": "chair",
          "display": "Chair",
          "vi": "cái ghế",
          "emoji": "🪑",
          "riddle": "What seat with four legs do you use at a table?",
          "riddleVi": "Chỗ ngồi bốn chân nào con dùng khi ngồi bên bàn?",
          "examples": [
            {
              "en": "Sit on the chair!",
              "vi": "Ngồi lên ghế nào!"
            },
            {
              "en": "This chair is small.",
              "vi": "Cái ghế này nhỏ."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "chair",
          "find": "Find the chair.",
          "difficulty": 1
        },
        {
          "id": "home-sofa",
          "en": "sofa",
          "display": "Sofa",
          "vi": "ghế sofa",
          "emoji": "🛋️",
          "riddle": "What big soft couch in the living room fits the whole family?",
          "riddleVi": "Chiếc ghế dài êm ái lớn nào ở phòng khách đủ chỗ cho cả gia đình?",
          "examples": [
            {
              "en": "Sit on the sofa.",
              "vi": "Ngồi lên sofa nào."
            },
            {
              "en": "The sofa is soft.",
              "vi": "Sofa thật mềm."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "sofa",
          "find": "Find the sofa.",
          "difficulty": 2
        },
        {
          "id": "home-television",
          "en": "television",
          "display": "Television",
          "vi": "tivi",
          "emoji": "📺",
          "riddle": "What screen in the living room do you watch cartoons on?",
          "riddleVi": "Chiếc màn hình nào ở phòng khách để con xem phim hoạt hình?",
          "examples": [
            {
              "en": "I watch television.",
              "vi": "Con xem tivi."
            },
            {
              "en": "Turn off the television, please.",
              "vi": "Tắt tivi đi nhé."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "television",
          "find": "Find the television.",
          "difficulty": 1
        },
        {
          "id": "home-bedroom",
          "en": "bedroom",
          "display": "Bedroom",
          "vi": "phòng ngủ",
          "emoji": "🚪🛏️",
          "riddle": "Which room in the house is where you sleep?",
          "riddleVi": "Căn phòng nào trong nhà là nơi con ngủ?",
          "examples": [
            {
              "en": "I sleep in the bedroom.",
              "vi": "Con ngủ trong phòng ngủ."
            },
            {
              "en": "My bedroom is nice.",
              "vi": "Phòng ngủ của con rất đẹp."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "bedroom",
          "find": "Find the bedroom.",
          "difficulty": 2
        },
        {
          "id": "home-kitchen",
          "en": "kitchen",
          "display": "Kitchen",
          "vi": "nhà bếp",
          "emoji": "🏠🍳",
          "riddle": "Which room in the house is where Mom cooks food?",
          "riddleVi": "Căn phòng nào trong nhà là nơi mẹ nấu ăn?",
          "examples": [
            {
              "en": "Mom is in the kitchen.",
              "vi": "Mẹ đang ở trong bếp."
            },
            {
              "en": "We cook in the kitchen.",
              "vi": "Chúng con nấu ăn trong bếp."
            }
          ],
          "phonics": {
            "initial": "k",
            "chunks": null
          },
          "say": "kitchen",
          "find": "Find the kitchen.",
          "difficulty": 2
        },
        {
          "id": "home-bathroom",
          "en": "bathroom",
          "display": "Bathroom",
          "vi": "phòng tắm",
          "emoji": "🛁",
          "riddle": "Which room in the house do you take a shower in?",
          "riddleVi": "Căn phòng nào trong nhà là nơi con tắm rửa?",
          "examples": [
            {
              "en": "I am in the bathroom.",
              "vi": "Con đang ở trong phòng tắm."
            },
            {
              "en": "I wash in the bathroom.",
              "vi": "Con tắm rửa trong phòng tắm."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "bathroom",
          "find": "Find the bathroom.",
          "difficulty": 2
        },
        {
          "id": "home-garden",
          "en": "garden",
          "display": "Garden",
          "vi": "khu vườn",
          "emoji": "🪴",
          "riddle": "What green outdoor area around a house has flowers and trees?",
          "riddleVi": "Khoảng sân xanh ngoài trời nào quanh nhà có hoa và cây cối?",
          "examples": [
            {
              "en": "I play in the garden.",
              "vi": "Con chơi trong vườn."
            },
            {
              "en": "The garden is green.",
              "vi": "Khu vườn xanh mát."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "garden",
          "find": "Find the garden.",
          "difficulty": 2
        },
        {
          "id": "home-lamp",
          "en": "lamp",
          "display": "Lamp",
          "vi": "cái đèn",
          "emoji": "💡",
          "riddle": "What do you turn on to make a dark room bright?",
          "riddleVi": "Vật gì con bật lên để làm sáng một căn phòng tối?",
          "examples": [
            {
              "en": "Turn on the lamp!",
              "vi": "Bật đèn lên nào!"
            },
            {
              "en": "The lamp is bright.",
              "vi": "Cái đèn thật sáng."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": [
              "l",
              "a",
              "m",
              "p"
            ]
          },
          "say": "lamp",
          "find": "Find the lamp.",
          "difficulty": 2
        },
        {
          "id": "home-clock",
          "en": "clock",
          "display": "Clock",
          "vi": "đồng hồ",
          "emoji": "⏰",
          "riddle": "What round thing on the wall ticks and tells the time?",
          "riddleVi": "Vật hình tròn nào treo trên tường kêu tích tắc và chỉ giờ?",
          "examples": [
            {
              "en": "Look at the clock!",
              "vi": "Nhìn đồng hồ kìa!"
            },
            {
              "en": "The clock goes tick-tock.",
              "vi": "Đồng hồ kêu tích tắc."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "clock",
          "find": "Find the clock.",
          "difficulty": 2
        },
        {
          "id": "home-mirror",
          "en": "mirror",
          "display": "Mirror",
          "vi": "cái gương",
          "emoji": "🪞",
          "riddle": "What shiny glass lets you see your own face?",
          "riddleVi": "Tấm kính sáng bóng nào giúp con soi thấy khuôn mặt mình?",
          "examples": [
            {
              "en": "I look in the mirror.",
              "vi": "Con nhìn vào gương."
            },
            {
              "en": "The mirror is big.",
              "vi": "Cái gương thật to."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "mirror",
          "find": "Find the mirror.",
          "difficulty": 2
        },
        {
          "id": "home-phone",
          "en": "phone",
          "display": "Phone",
          "vi": "điện thoại",
          "emoji": "📱",
          "riddle": "What rings when someone calls you?",
          "riddleVi": "Cái gì reo lên khi có người gọi cho con?",
          "examples": [
            {
              "en": "The phone is ringing.",
              "vi": "Điện thoại đang reo."
            },
            {
              "en": "Answer the phone, please.",
              "vi": "Nghe điện thoại giúp con với."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "phone",
          "find": "Find the phone.",
          "difficulty": 1
        },
        {
          "id": "home-blanket",
          "en": "blanket",
          "display": "Blanket",
          "vi": "cái chăn",
          "emoji": "🛌",
          "riddle": "What warm cover do you pull over yourself in bed?",
          "riddleVi": "Tấm vải ấm áp nào con đắp lên người khi nằm trên giường?",
          "examples": [
            {
              "en": "My blanket is warm.",
              "vi": "Chăn của con thật ấm."
            },
            {
              "en": "I need a blanket.",
              "vi": "Con cần một cái chăn."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "blanket",
          "find": "Find the blanket.",
          "difficulty": 2
        },
        {
          "id": "home-sink",
          "en": "sink",
          "display": "Sink",
          "vi": "bồn rửa",
          "emoji": "🚰",
          "riddle": "Where do you turn on the faucet to wash your hands?",
          "riddleVi": "Con vặn vòi nước rửa tay ở chỗ nào?",
          "examples": [
            {
              "en": "I wash my hands at the sink.",
              "vi": "Con rửa tay ở bồn rửa."
            },
            {
              "en": "The sink is clean.",
              "vi": "Bồn rửa thật sạch."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "i",
              "n",
              "k"
            ]
          },
          "say": "sink",
          "find": "Find the sink.",
          "difficulty": 3
        },
        {
          "id": "home-toilet",
          "en": "toilet",
          "display": "Toilet",
          "vi": "bồn cầu",
          "emoji": "🚽",
          "riddle": "What seat in the bathroom do you flush after using it?",
          "riddleVi": "Bồn vệ sinh nào trong phòng tắm con cần xả nước sau khi dùng?",
          "examples": [
            {
              "en": "Use the toilet.",
              "vi": "Đi vệ sinh nào."
            },
            {
              "en": "Flush the toilet.",
              "vi": "Xả nước bồn cầu."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "toilet",
          "find": "Find the toilet.",
          "difficulty": 2
        },
        {
          "id": "home-house",
          "en": "house",
          "display": "House",
          "vi": "ngôi nhà",
          "emoji": "🏠",
          "riddle": "Where do you live with your family?",
          "riddleVi": "Con sống ở đâu cùng gia đình?",
          "examples": [
            {
              "en": "This is my house.",
              "vi": "Đây là nhà của con."
            },
            {
              "en": "I love my house.",
              "vi": "Con yêu ngôi nhà của con."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "house",
          "find": "Find the house.",
          "difficulty": 1
        },
        {
          "id": "home-key",
          "en": "key",
          "display": "Key",
          "vi": "chìa khóa",
          "emoji": "🔑",
          "riddle": "What small metal thing opens a door?",
          "riddleVi": "Vật kim loại nhỏ nào mở được cánh cửa?",
          "examples": [
            {
              "en": "Mom has the key.",
              "vi": "Mẹ cầm chìa khóa."
            },
            {
              "en": "Open the door with the key!",
              "vi": "Mở cửa bằng chìa khóa nào!"
            }
          ],
          "phonics": {
            "initial": "k",
            "chunks": [
              "k",
              "ey"
            ]
          },
          "say": "key",
          "find": "Find the key.",
          "difficulty": 1
        },
        {
          "id": "home-box",
          "en": "box",
          "display": "Box",
          "vi": "cái hộp",
          "emoji": "📦",
          "riddle": "What do you put your toys in to keep them tidy?",
          "riddleVi": "Con cất đồ chơi vào đâu cho gọn gàng?",
          "examples": [
            {
              "en": "I put my toys in the box.",
              "vi": "Con cất đồ chơi vào hộp."
            },
            {
              "en": "The box is big.",
              "vi": "Cái hộp thật to."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": [
              "b",
              "o",
              "x"
            ]
          },
          "say": "box",
          "find": "Find the box.",
          "difficulty": 1
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: This is the ... (Đây là phòng ...)",
          "level": 1,
          "examples": [
            {
              "en": "This is the kitchen.",
              "vi": "Đây là nhà bếp.",
              "emoji": "🏠🍳"
            },
            {
              "en": "This is the bedroom.",
              "vi": "Đây là phòng ngủ.",
              "emoji": "🚪🛏️"
            }
          ]
        },
        {
          "title": "Mẫu 2: Where is the ...? (Cái ... ở đâu?)",
          "level": 2,
          "examples": [
            {
              "en": "Where is the lamp?",
              "vi": "Cái đèn ở đâu?",
              "emoji": "💡"
            },
            {
              "en": "Where is the clock?",
              "vi": "Cái đồng hồ ở đâu?",
              "emoji": "⏰"
            }
          ]
        },
        {
          "title": "Mẫu 3: It is in the ... (Nó ở trong phòng ...)",
          "level": 1,
          "examples": [
            {
              "en": "It is in the bathroom.",
              "vi": "Nó ở trong phòng tắm.",
              "emoji": "🛁"
            },
            {
              "en": "It is in the garden.",
              "vi": "Nó ở trong khu vườn.",
              "emoji": "🪴"
            }
          ]
        },
        {
          "title": "Mẫu 4: Sit on the ... (Hãy ngồi trên cái ...)",
          "level": 1,
          "examples": [
            {
              "en": "Sit on the sofa.",
              "vi": "Hãy ngồi lên ghế sofa.",
              "emoji": "🛋️"
            },
            {
              "en": "Sit on the chair.",
              "vi": "Hãy ngồi lên ghế.",
              "emoji": "🪑"
            }
          ]
        },
        {
          "title": "Mẫu 5: Turn on/off the ... (Bật/Tắt cái ...)",
          "level": 1,
          "examples": [
            {
              "en": "Turn on the television.",
              "vi": "Hãy bật tivi lên.",
              "emoji": "📺"
            },
            {
              "en": "Turn off the light.",
              "vi": "Hãy tắt đèn đi.",
              "emoji": "💡"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "This is my house. I sit on the sofa in the living room. Mom is in the kitchen cooking yummy food. I look out of the window at the garden.",
          "vi": "Đây là nhà của con. Con ngồi trên sofa ở phòng khách. Mẹ đang ở trong bếp nấu đồ ăn ngon. Con nhìn qua cửa sổ ra khu vườn.",
          "level": 2
        },
        {
          "en": "In my bedroom, I have a soft bed. I have a warm blanket. I turn on the lamp and look at the clock. It is time to sleep.",
          "vi": "Trong phòng ngủ, con có cái giường mềm. Con có chăn ấm. Con bật đèn và nhìn đồng hồ. Đã đến giờ đi ngủ rồi.",
          "level": 1
        },
        {
          "en": "I go to the bathroom. I look in the mirror and wash my hands at the sink. I brush my teeth. The bathroom is clean and nice!",
          "vi": "Con vào phòng tắm. Con nhìn vào gương và rửa tay ở bồn rửa. Con đánh răng. Phòng tắm thật sạch sẽ và đẹp đẽ!",
          "level": 2
        }
      ]
    },
    {
      "id": "kitchen",
      "title": "Đồ dùng nhà bếp",
      "icon": "🍽️",
      "olderOnly": false,
      "words": [
        {
          "id": "kitchen-bowl",
          "en": "bowl",
          "display": "Bowl",
          "vi": "cái bát",
          "emoji": "🥣",
          "riddle": "What deep round dish holds your soup or rice?",
          "riddleVi": "Chiếc bát tròn lòng sâu nào đựng súp hoặc cơm của con?",
          "examples": [
            {
              "en": "I have a bowl of soup.",
              "vi": "Con có một bát súp."
            },
            {
              "en": "Wash the bowl, please.",
              "vi": "Rửa cái bát nhé."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "bowl",
          "find": "Find the bowl.",
          "difficulty": 1
        },
        {
          "id": "kitchen-plate",
          "en": "plate",
          "display": "Plate",
          "vi": "cái đĩa",
          "emoji": "🍽️",
          "riddle": "What flat round dish do you put your dinner on?",
          "riddleVi": "Vật tròn phẳng nào dùng để bày thức ăn bữa tối?",
          "examples": [
            {
              "en": "The fish is on the plate.",
              "vi": "Con cá ở trên đĩa."
            },
            {
              "en": "This plate is big.",
              "vi": "Cái đĩa này to."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "plate",
          "find": "Find the plate.",
          "difficulty": 1
        },
        {
          "id": "kitchen-spoon",
          "en": "spoon",
          "display": "Spoon",
          "vi": "cái thìa",
          "emoji": "🥄",
          "riddle": "What utensil do you use to scoop up soup?",
          "riddleVi": "Dụng cụ nào con dùng để múc súp lên ăn?",
          "examples": [
            {
              "en": "Eat with a spoon.",
              "vi": "Ăn bằng thìa."
            },
            {
              "en": "This spoon is silver.",
              "vi": "Cái thìa này màu bạc."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "p",
              "oo",
              "n"
            ]
          },
          "say": "spoon",
          "find": "Find the spoon.",
          "difficulty": 1
        },
        {
          "id": "kitchen-fork",
          "en": "fork",
          "display": "Fork",
          "vi": "cái nĩa",
          "emoji": "🍴",
          "riddle": "What utensil has sharp prongs for picking up food?",
          "riddleVi": "Dụng cụ nào có các đầu nhọn để xiên thức ăn?",
          "examples": [
            {
              "en": "I use a fork.",
              "vi": "Con dùng nĩa."
            },
            {
              "en": "This fork is small.",
              "vi": "Cái nĩa này nhỏ."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "fork",
          "find": "Find the fork.",
          "difficulty": 2
        },
        {
          "id": "kitchen-chopsticks",
          "en": "chopsticks",
          "display": "Chopsticks",
          "vi": "đôi đũa",
          "emoji": "🥢",
          "riddle": "What pair of thin sticks do we use to pick up rice and noodles?",
          "riddleVi": "Cặp que mảnh nào chúng ta dùng để gắp cơm và mì?",
          "examples": [
            {
              "en": "I use chopsticks.",
              "vi": "Con dùng đũa."
            },
            {
              "en": "The chopsticks are long.",
              "vi": "Đôi đũa thật dài."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "chopsticks",
          "find": "Find the chopsticks.",
          "difficulty": 1
        },
        {
          "id": "kitchen-cup",
          "en": "cup",
          "display": "Cup",
          "vi": "cái cốc",
          "emoji": "☕",
          "riddle": "What small mug with a handle holds hot tea or coffee?",
          "riddleVi": "Chiếc cốc nhỏ có quai nào dùng để đựng trà nóng hoặc cà phê?",
          "examples": [
            {
              "en": "I have a cup of tea.",
              "vi": "Con có một cốc trà."
            },
            {
              "en": "This cup is small.",
              "vi": "Cái cốc này nhỏ."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": [
              "c",
              "u",
              "p"
            ]
          },
          "say": "cup",
          "find": "Find the cup.",
          "difficulty": 1
        },
        {
          "id": "kitchen-pot",
          "en": "pot",
          "display": "Pot",
          "vi": "cái nồi",
          "emoji": "🍲",
          "riddle": "What deep metal cookware is used to boil soup?",
          "riddleVi": "Dụng cụ nấu ăn bằng kim loại lòng sâu nào dùng để nấu súp?",
          "examples": [
            {
              "en": "Mom cooks soup in a pot.",
              "vi": "Mẹ nấu súp trong nồi."
            },
            {
              "en": "The pot is hot.",
              "vi": "Cái nồi đang nóng."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": [
              "p",
              "o",
              "t"
            ]
          },
          "say": "pot",
          "find": "Find the pot.",
          "difficulty": 2
        },
        {
          "id": "kitchen-pan",
          "en": "pan",
          "display": "Pan",
          "vi": "cái chảo",
          "emoji": "🍳",
          "riddle": "What flat cookware with a long handle is used to fry eggs?",
          "riddleVi": "Dụng cụ nấu ăn mặt phẳng có tay cầm dài nào dùng để rán trứng?",
          "examples": [
            {
              "en": "Mom fries eggs in a pan.",
              "vi": "Mẹ rán trứng trong chảo."
            },
            {
              "en": "Wash the pan, please.",
              "vi": "Rửa cái chảo nhé."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": [
              "p",
              "a",
              "n"
            ]
          },
          "say": "pan",
          "find": "Find the pan.",
          "difficulty": 2
        },
        {
          "id": "kitchen-knife",
          "en": "knife",
          "display": "Knife",
          "vi": "con dao",
          "emoji": "🔪",
          "riddle": "What sharp kitchen tool is used to cut vegetables and meat?",
          "riddleVi": "Dụng cụ nhà bếp sắc bén nào dùng để cắt rau củ và thịt?",
          "examples": [
            {
              "en": "Be careful with the knife!",
              "vi": "Cẩn thận với con dao nhé!"
            },
            {
              "en": "The knife is sharp.",
              "vi": "Con dao rất sắc."
            }
          ],
          "phonics": {
            "initial": "k",
            "chunks": null
          },
          "say": "knife",
          "find": "Find the knife.",
          "difficulty": 2
        },
        {
          "id": "kitchen-fridge",
          "en": "fridge",
          "display": "Fridge",
          "vi": "tủ lạnh",
          "emoji": "🧊",
          "riddle": "What keeps your milk and food cold?",
          "riddleVi": "Cái gì giữ sữa và đồ ăn của con luôn mát lạnh?",
          "examples": [
            {
              "en": "The milk is in the fridge.",
              "vi": "Sữa ở trong tủ lạnh."
            },
            {
              "en": "The fridge is cold.",
              "vi": "Tủ lạnh thật mát."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "fridge",
          "find": "Find the fridge.",
          "difficulty": 2
        },
        {
          "id": "kitchen-sponge",
          "en": "sponge",
          "display": "Sponge",
          "vi": "miếng bọt biển",
          "emoji": "🧽",
          "riddle": "What soft squishy pad do you scrub dishes with?",
          "riddleVi": "Miếng xốp mềm nào con dùng để cọ rửa bát đĩa?",
          "examples": [
            {
              "en": "I wash the bowl with a sponge.",
              "vi": "Con rửa bát bằng miếng bọt biển."
            },
            {
              "en": "The sponge is soft.",
              "vi": "Miếng bọt biển thật mềm."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "sponge",
          "find": "Find the sponge.",
          "difficulty": 3
        },
        {
          "id": "kitchen-trash-can",
          "en": "trash can",
          "display": "Trash can",
          "vi": "thùng rác",
          "emoji": "🗑️",
          "riddle": "Where do you throw away garbage and wrappers?",
          "riddleVi": "Con vứt rác và vỏ bánh kẹo vào đâu?",
          "examples": [
            {
              "en": "Put it in the trash can!",
              "vi": "Bỏ nó vào thùng rác nào!"
            },
            {
              "en": "Close the lid, please.",
              "vi": "Đậy nắp lại nhé."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "trash can",
          "find": "Find the trash can.",
          "difficulty": 2
        },
        {
          "id": "kitchen-broom",
          "en": "broom",
          "display": "Broom",
          "vi": "cái chổi",
          "emoji": "🧹",
          "riddle": "What long-handled brush do you use to sweep dust off the floor?",
          "riddleVi": "Dụng cụ cán dài nào con dùng để quét bụi trên sàn nhà?",
          "examples": [
            {
              "en": "I sweep with a broom.",
              "vi": "Con quét nhà bằng chổi."
            },
            {
              "en": "The broom is long.",
              "vi": "Cái chổi thật dài."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "broom",
          "find": "Find the broom.",
          "difficulty": 2
        },
        {
          "id": "kitchen-cabinet",
          "en": "cabinet",
          "display": "Cabinet",
          "vi": "tủ bếp",
          "emoji": "🗄️",
          "riddle": "What kitchen cupboard holds your plates and bowls?",
          "riddleVi": "Chiếc tủ nhà bếp nào dùng để cất giữ bát đĩa?",
          "examples": [
            {
              "en": "The bowls are in the cabinet.",
              "vi": "Bát ở trong tủ bếp."
            },
            {
              "en": "Open the cabinet!",
              "vi": "Mở tủ bếp ra nào!"
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "cabinet",
          "find": "Find the cabinet.",
          "difficulty": 3
        },
        {
          "id": "kitchen-basket",
          "en": "basket",
          "display": "Basket",
          "vi": "cái giỏ",
          "emoji": "🧺",
          "riddle": "What do you carry fruit and vegetables in?",
          "riddleVi": "Con đựng trái cây và rau củ vào cái gì để xách?",
          "examples": [
            {
              "en": "The basket has apples in it.",
              "vi": "Trong giỏ có những quả táo."
            },
            {
              "en": "I carry the basket.",
              "vi": "Con xách cái giỏ."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "basket",
          "find": "Find the basket.",
          "difficulty": 2
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: A bowl of ... (Một bát ...)",
          "level": 1,
          "examples": [
            {
              "en": "A bowl of soup.",
              "vi": "Một bát súp.",
              "emoji": "🥣"
            },
            {
              "en": "A bowl of rice.",
              "vi": "Một bát cơm.",
              "emoji": "🍚"
            }
          ]
        },
        {
          "title": "Mẫu 2: Where is the ...? (Cái ... ở đâu?)",
          "level": 2,
          "examples": [
            {
              "en": "Where is the spoon?",
              "vi": "Cái thìa ở đâu?",
              "emoji": "🥄"
            },
            {
              "en": "Where is the pot?",
              "vi": "Cái nồi ở đâu?",
              "emoji": "🍲"
            }
          ]
        },
        {
          "title": "Mẫu 3: Put it in/on ... (Hãy để nó vào/lên ...)",
          "level": 1,
          "examples": [
            {
              "en": "Put it on the table.",
              "vi": "Để nó lên bàn nhé.",
              "emoji": "🍽️"
            },
            {
              "en": "Put it in the fridge.",
              "vi": "Để nó vào tủ lạnh nhé.",
              "emoji": "🧊"
            }
          ]
        },
        {
          "title": "Mẫu 4: I use a ... (Con dùng một cái ...)",
          "level": 1,
          "examples": [
            {
              "en": "I use a fork.",
              "vi": "Con dùng một cái dĩa.",
              "emoji": "🍴"
            },
            {
              "en": "I use a sponge.",
              "vi": "Con dùng miếng bọt biển.",
              "emoji": "🧽"
            }
          ]
        },
        {
          "title": "Mẫu 5: Give me the ... (Đưa con cái ...)",
          "level": 1,
          "examples": [
            {
              "en": "Give me the cup.",
              "vi": "Đưa con cái tách.",
              "emoji": "☕"
            },
            {
              "en": "Give me the plate.",
              "vi": "Đưa con cái đĩa.",
              "emoji": "🍽️"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "Mom is in the kitchen. She cooks soup in a pot. She fries eggs in a pan. The kitchen smells good!",
          "vi": "Mẹ đang ở trong bếp. Mẹ nấu súp trong nồi. Mẹ rán trứng trong chảo. Nhà bếp thơm quá!",
          "level": 1
        },
        {
          "en": "I help my mom. I put the plate and bowl on the table. I use a spoon to eat. I drink water from a glass.",
          "vi": "Con giúp mẹ. Con để đĩa và bát lên bàn. Con dùng thìa để ăn. Con uống nước trong ly.",
          "level": 2
        },
        {
          "en": "After dinner, we clean up. I use a sponge and dish soap to wash the bowl. I use a broom to sweep the floor.",
          "vi": "Sau bữa tối, chúng con dọn dẹp. Con dùng bọt biển và nước rửa bát để rửa bát. Con dùng chổi để quét sàn nhà.",
          "level": 2
        }
      ]
    },
    {
      "id": "places",
      "title": "Thế giới quanh em",
      "icon": "🏙️",
      "olderOnly": false,
      "words": [
        {
          "id": "places-school",
          "en": "school",
          "display": "School",
          "vi": "trường học",
          "emoji": "🏫",
          "riddle": "Where do children go every weekday to study with teachers?",
          "riddleVi": "Các bạn nhỏ đi đâu mỗi ngày trong tuần để học cùng thầy cô?",
          "examples": [
            {
              "en": "I go to school.",
              "vi": "Con đi học."
            },
            {
              "en": "My school is big.",
              "vi": "Trường của con thật to."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "school",
          "find": "Find the school.",
          "difficulty": 1
        },
        {
          "id": "places-hospital",
          "en": "hospital",
          "display": "Hospital",
          "vi": "bệnh viện",
          "emoji": "🏥",
          "riddle": "Where do doctors and nurses help sick people?",
          "riddleVi": "Nơi nào các bác sĩ và y tá chăm sóc người bị ốm?",
          "examples": [
            {
              "en": "We go to the hospital.",
              "vi": "Chúng con đi bệnh viện."
            },
            {
              "en": "The doctor works there.",
              "vi": "Bác sĩ làm việc ở đó."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "hospital",
          "find": "Find the hospital.",
          "difficulty": 2
        },
        {
          "id": "places-supermarket",
          "en": "supermarket",
          "display": "Supermarket",
          "vi": "siêu thị",
          "emoji": "🛒",
          "riddle": "Where do families push a cart to buy lots of food?",
          "riddleVi": "Nơi nào cả nhà đẩy xe hàng để mua rất nhiều thực phẩm?",
          "examples": [
            {
              "en": "We buy food at the supermarket.",
              "vi": "Cả nhà mua đồ ăn ở siêu thị."
            },
            {
              "en": "I like the supermarket.",
              "vi": "Con thích đi siêu thị."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "supermarket",
          "find": "Find the supermarket.",
          "difficulty": 2
        },
        {
          "id": "places-library",
          "en": "library",
          "display": "Library",
          "vi": "thư viện",
          "emoji": "📚",
          "riddle": "Where can you borrow and read books quietly?",
          "riddleVi": "Con có thể đến đâu để mượn và đọc sách trong yên tĩnh?",
          "examples": [
            {
              "en": "I read books in the library.",
              "vi": "Con đọc sách ở thư viện."
            },
            {
              "en": "The library is quiet.",
              "vi": "Thư viện thật yên tĩnh."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": null
          },
          "say": "library",
          "find": "Find the library.",
          "difficulty": 2
        },
        {
          "id": "places-playground",
          "en": "playground",
          "display": "Playground",
          "vi": "sân chơi",
          "emoji": "🎠",
          "riddle": "Where do kids go to play on slides and swings?",
          "riddleVi": "Các bạn nhỏ đến đâu để chơi cầu trượt và xích đu?",
          "examples": [
            {
              "en": "I play with my friends at the playground.",
              "vi": "Con chơi với các bạn ở sân chơi."
            },
            {
              "en": "The playground is fun.",
              "vi": "Sân chơi thật vui."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "playground",
          "find": "Find the playground.",
          "difficulty": 1
        },
        {
          "id": "places-street",
          "en": "street",
          "display": "Street",
          "vi": "đường phố",
          "emoji": "🛣️",
          "riddle": "What paved road do cars drive on in a town?",
          "riddleVi": "Con đường trải nhựa nào cho ô tô chạy trong thị trấn?",
          "examples": [
            {
              "en": "Cars go along the street.",
              "vi": "Ô tô chạy trên đường phố."
            },
            {
              "en": "This street is long.",
              "vi": "Con phố này thật dài."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "street",
          "find": "Find the street.",
          "difficulty": 2
        },
        {
          "id": "places-city",
          "en": "city",
          "display": "City",
          "vi": "thành phố",
          "emoji": "🏙️",
          "riddle": "What huge busy place has tall buildings and many people?",
          "riddleVi": "Nơi rộng lớn nhộn nhịp nào có nhiều tòa nhà cao tầng và đông người?",
          "examples": [
            {
              "en": "This is a big city.",
              "vi": "Đây là một thành phố lớn."
            },
            {
              "en": "I live in a city.",
              "vi": "Con sống ở thành phố."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "city",
          "find": "Find the city.",
          "difficulty": 2
        },
        {
          "id": "places-village",
          "en": "village",
          "display": "Village",
          "vi": "ngôi làng",
          "emoji": "🏡",
          "riddle": "What small quiet place in the countryside has few houses?",
          "riddleVi": "Nơi nhỏ bé yên bình nào ở vùng quê có ít nhà cửa?",
          "examples": [
            {
              "en": "This is a small village.",
              "vi": "Đây là một ngôi làng nhỏ."
            },
            {
              "en": "The village is quiet.",
              "vi": "Ngôi làng thật yên bình."
            }
          ],
          "phonics": {
            "initial": "v",
            "chunks": null
          },
          "say": "village",
          "find": "Find the village.",
          "difficulty": 3
        },
        {
          "id": "places-mountain",
          "en": "mountain",
          "display": "Mountain",
          "vi": "ngọn núi",
          "emoji": "⛰️",
          "riddle": "What very high rocky land reaches up toward the clouds?",
          "riddleVi": "Vùng đất đá rất cao nào vươn lên tận mây xanh?",
          "examples": [
            {
              "en": "The mountain is high.",
              "vi": "Ngọn núi thật cao."
            },
            {
              "en": "I want to climb a mountain.",
              "vi": "Con muốn leo núi."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "mountain",
          "find": "Find the mountain.",
          "difficulty": 2
        },
        {
          "id": "places-river",
          "en": "river",
          "display": "River",
          "vi": "dòng sông",
          "emoji": "🏞️",
          "riddle": "What long stream of fresh water flows toward the sea?",
          "riddleVi": "Dòng nước ngọt dài nào chảy xuôi ra biển?",
          "examples": [
            {
              "en": "The river is long.",
              "vi": "Dòng sông thật dài."
            },
            {
              "en": "Fish live in the river.",
              "vi": "Cá sống dưới sông."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "river",
          "find": "Find the river.",
          "difficulty": 2
        },
        {
          "id": "places-police-station",
          "en": "police station",
          "display": "Police station",
          "vi": "đồn cảnh sát",
          "emoji": "👮🏢",
          "riddle": "Where do officers work to keep the neighborhood safe?",
          "riddleVi": "Các chú cảnh sát làm việc ở đâu để giữ bình yên khu phố?",
          "examples": [
            {
              "en": "The police officers work here.",
              "vi": "Các chú cảnh sát làm việc ở đây."
            },
            {
              "en": "They help people.",
              "vi": "Các chú giúp đỡ mọi người."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "police station",
          "find": "Find the police station.",
          "difficulty": 3
        },
        {
          "id": "places-fire-station",
          "en": "fire station",
          "display": "Fire station",
          "vi": "trạm cứu hỏa",
          "emoji": "🚒🏢",
          "riddle": "Where are the big red trucks kept to put out fires?",
          "riddleVi": "Những chiếc xe màu đỏ lớn chữa cháy được đậu ở đâu?",
          "examples": [
            {
              "en": "The fire truck is here.",
              "vi": "Xe cứu hỏa ở đây."
            },
            {
              "en": "The firefighters are brave.",
              "vi": "Các chú lính cứu hỏa rất dũng cảm."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "fire station",
          "find": "Find the fire station.",
          "difficulty": 3
        },
        {
          "id": "places-park",
          "en": "park",
          "display": "Park",
          "vi": "công viên",
          "emoji": "🌳🪑",
          "riddle": "What green public place has trees, benches, and walking paths?",
          "riddleVi": "Nơi công cộng xanh mát nào có nhiều cây, ghế đá và đường đi bộ?",
          "examples": [
            {
              "en": "I play in the park.",
              "vi": "Con chơi trong công viên."
            },
            {
              "en": "There are many trees in the park.",
              "vi": "Trong công viên có rất nhiều cây."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "park",
          "find": "Find the park.",
          "difficulty": 1
        },
        {
          "id": "places-store",
          "en": "store",
          "display": "Store",
          "vi": "cửa hàng",
          "emoji": "🏪",
          "riddle": "What small shop can you visit to buy toys or snacks?",
          "riddleVi": "Cửa tiệm nhỏ nào con có thể ghé vào mua đồ chơi hoặc đồ ăn vặt?",
          "examples": [
            {
              "en": "I buy a toy at the store.",
              "vi": "Con mua đồ chơi ở cửa hàng."
            },
            {
              "en": "This is a small store.",
              "vi": "Đây là một cửa hàng nhỏ."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "store",
          "find": "Find the store.",
          "difficulty": 2
        },
        {
          "id": "places-zoo",
          "en": "zoo",
          "display": "Zoo",
          "vi": "sở thú",
          "emoji": "🦁🐘",
          "riddle": "Where can you visit to see lions, elephants, and monkeys?",
          "riddleVi": "Con có thể đi tham quan ở đâu để ngắm sư tử, voi và khỉ?",
          "examples": [
            {
              "en": "I see a lion at the zoo.",
              "vi": "Con thấy sư tử ở sở thú."
            },
            {
              "en": "Let's go to the zoo!",
              "vi": "Cùng đi sở thú nào!"
            }
          ],
          "phonics": {
            "initial": "z",
            "chunks": [
              "z",
              "oo"
            ]
          },
          "say": "zoo",
          "find": "Find the zoo.",
          "difficulty": 1
        },
        {
          "id": "places-bridge",
          "en": "bridge",
          "display": "Bridge",
          "vi": "cây cầu",
          "emoji": "🌉",
          "riddle": "What structure goes over a river so cars and people can cross?",
          "riddleVi": "Công trình nào bắc qua sông để xe cộ và người đi qua?",
          "examples": [
            {
              "en": "Cross the bridge.",
              "vi": "Đi qua cầu."
            },
            {
              "en": "The bridge is long.",
              "vi": "Cây cầu thật dài."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "bridge",
          "find": "Find the bridge.",
          "difficulty": 2
        },
        {
          "id": "places-beach",
          "en": "beach",
          "display": "Beach",
          "vi": "bãi biển",
          "emoji": "🏖️",
          "riddle": "What sandy place by the ocean is great for swimming?",
          "riddleVi": "Bãi cát nào nằm cạnh đại dương rất tuyệt để đi bơi?",
          "examples": [
            {
              "en": "I swim at the beach.",
              "vi": "Con bơi ở bãi biển."
            },
            {
              "en": "I like the beach.",
              "vi": "Con thích bãi biển."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "beach",
          "find": "Find the beach.",
          "difficulty": 1
        },
        {
          "id": "places-lake",
          "en": "lake",
          "display": "Lake",
          "vi": "cái hồ",
          "emoji": "🛶",
          "riddle": "What big area of calm water is surrounded by land?",
          "riddleVi": "Vùng nước rộng yên ả nào được bao quanh bởi đất liền?",
          "examples": [
            {
              "en": "There is a boat on the lake.",
              "vi": "Có một chiếc thuyền trên hồ."
            },
            {
              "en": "The lake is blue.",
              "vi": "Cái hồ màu xanh."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": null
          },
          "say": "lake",
          "find": "Find the lake.",
          "difficulty": 3
        },
        {
          "id": "places-field",
          "en": "field",
          "display": "Field",
          "vi": "cánh đồng",
          "emoji": "🌾",
          "riddle": "What wide open grassy land is found on farms?",
          "riddleVi": "Vùng đất cỏ rộng thênh thang nào thường thấy ở nông thôn?",
          "examples": [
            {
              "en": "The field is green.",
              "vi": "Cánh đồng xanh mướt."
            },
            {
              "en": "I run in the field.",
              "vi": "Con chạy trên cánh đồng."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "field",
          "find": "Find the field.",
          "difficulty": 3
        },
        {
          "id": "places-forest",
          "en": "forest",
          "display": "Forest",
          "vi": "khu rừng",
          "emoji": "🌲",
          "riddle": "What large area is covered with thousands of wild trees?",
          "riddleVi": "Khu vực rộng lớn nào được bao phủ bởi hàng nghìn cây cối hoang dã?",
          "examples": [
            {
              "en": "Many animals live in the forest.",
              "vi": "Nhiều con vật sống trong rừng."
            },
            {
              "en": "The forest has tall trees.",
              "vi": "Khu rừng có những cây cao."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "forest",
          "find": "Find the forest.",
          "difficulty": 2
        },
        {
          "id": "places-tent",
          "en": "tent",
          "display": "Tent",
          "vi": "cái lều",
          "emoji": "⛺",
          "riddle": "What small cloth house do you sleep in when you camp?",
          "riddleVi": "Ngôi nhà vải nhỏ nào con ngủ trong khi cắm trại?",
          "examples": [
            {
              "en": "We sleep in a tent.",
              "vi": "Cả nhà ngủ trong lều."
            },
            {
              "en": "The tent is orange.",
              "vi": "Cái lều màu cam."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": [
              "t",
              "e",
              "n",
              "t"
            ]
          },
          "say": "tent",
          "find": "Find the tent.",
          "difficulty": 2
        },
        {
          "id": "places-castle",
          "en": "castle",
          "display": "Castle",
          "vi": "lâu đài",
          "emoji": "🏰",
          "riddle": "What big stone house do kings and queens live in?",
          "riddleVi": "Ngôi nhà đá lớn nào là nơi vua và hoàng hậu sống?",
          "examples": [
            {
              "en": "The castle is very big.",
              "vi": "Lâu đài thật lớn."
            },
            {
              "en": "I draw a castle.",
              "vi": "Con vẽ một lâu đài."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "castle",
          "find": "Find the castle.",
          "difficulty": 2
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: I go to ... (Con đi đến ...)",
          "level": 1,
          "examples": [
            {
              "en": "I go to school.",
              "vi": "Con đi đến trường.",
              "emoji": "🏫"
            },
            {
              "en": "I go to the park.",
              "vi": "Con đi đến công viên.",
              "emoji": "🌳🪑"
            }
          ]
        },
        {
          "title": "Mẫu 2: I see a ... (Con thấy một ...)",
          "level": 1,
          "examples": [
            {
              "en": "I see a big city.",
              "vi": "Con thấy một thành phố lớn.",
              "emoji": "🏙️"
            },
            {
              "en": "I see a high mountain.",
              "vi": "Con thấy một ngọn núi cao.",
              "emoji": "⛰️"
            }
          ]
        },
        {
          "title": "Mẫu 3: Let's go to ... (Chúng mình cùng đi ... nhé)",
          "level": 1,
          "examples": [
            {
              "en": "Let's go to the zoo.",
              "vi": "Cùng đi sở thú nhé.",
              "emoji": "🦁🐘"
            },
            {
              "en": "Let's go to the beach.",
              "vi": "Cùng đi bãi biển nhé.",
              "emoji": "🏖️"
            }
          ]
        },
        {
          "title": "Mẫu 4: Walk on the ... (Đi bộ trên ...)",
          "level": 1,
          "examples": [
            {
              "en": "Walk on the street.",
              "vi": "Hãy đi bộ trên phố.",
              "emoji": "🛣️"
            },
            {
              "en": "Walk on the bridge.",
              "vi": "Hãy đi bộ trên cầu.",
              "emoji": "🌉"
            }
          ]
        },
        {
          "title": "Mẫu 5: It is a ... (Nó là một ...)",
          "level": 1,
          "examples": [
            {
              "en": "It is a small village.",
              "vi": "Nó là một ngôi làng nhỏ.",
              "emoji": "🏡"
            },
            {
              "en": "It is a beautiful lake.",
              "vi": "Nó là một cái hồ đẹp.",
              "emoji": "🛶"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "I live in a big city. I walk on the street. I see many stores and a long bridge. The city is very busy and fun!",
          "vi": "Con sống ở thành phố lớn. Con đi bộ trên phố. Con thấy nhiều cửa hàng và một cây cầu dài. Thành phố thật nhộn nhịp và vui vẻ!",
          "level": 2
        },
        {
          "en": "On Sunday, I go to the park with my family. I play at the playground and run in the green field. I love the park!",
          "vi": "Vào chủ nhật, con đi công viên cùng gia đình. Con chơi ở sân chơi và chạy trên cánh đồng xanh. Con yêu công viên!",
          "level": 2
        },
        {
          "en": "Let's go to the zoo! I see a big elephant and a strong lion. I see many animals from the forest. It is a great day!",
          "vi": "Cùng đi sở thú nào! Con thấy một con voi lớn và một con sư tử mạnh mẽ. Con thấy nhiều con vật từ rừng rậm. Thật là một ngày tuyệt vời!",
          "level": 1
        }
      ]
    },
    {
      "id": "transport",
      "title": "Phương tiện giao thông",
      "icon": "🚗",
      "olderOnly": false,
      "words": [
        {
          "id": "transport-bus",
          "en": "bus",
          "display": "Bus",
          "vi": "xe buýt",
          "emoji": "🚌",
          "riddle": "Which big road vehicle carries lots of passengers to school or work?",
          "riddleVi": "Phương tiện đường bộ lớn nào chở rất nhiều hành khách đi học hoặc đi làm?",
          "examples": [
            {
              "en": "I go by bus.",
              "vi": "Con đi bằng xe buýt."
            },
            {
              "en": "The bus is big.",
              "vi": "Xe buýt thật là to."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": [
              "b",
              "u",
              "s"
            ]
          },
          "say": "bus",
          "find": "Find the bus.",
          "difficulty": 1
        },
        {
          "id": "transport-car",
          "en": "car",
          "display": "Car",
          "vi": "ô tô",
          "emoji": "🚗",
          "riddle": "Which four-wheeled vehicle does a family usually drive?",
          "riddleVi": "Phương tiện bốn bánh nào các gia đình thường tự lái?",
          "examples": [
            {
              "en": "Dad drives a car.",
              "vi": "Bố lái ô tô."
            },
            {
              "en": "The car is red.",
              "vi": "Chiếc ô tô màu đỏ."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "car",
          "find": "Find the car.",
          "difficulty": 1
        },
        {
          "id": "transport-train",
          "en": "train",
          "display": "Train",
          "vi": "tàu hỏa",
          "emoji": "🚂",
          "riddle": "Which long vehicle runs on metal tracks and goes choo-choo?",
          "riddleVi": "Phương tiện dài nào chạy trên đường ray sắt và kêu xình xịch?",
          "examples": [
            {
              "en": "The train is long.",
              "vi": "Đoàn tàu thật dài."
            },
            {
              "en": "The train goes choo-choo.",
              "vi": "Tàu hỏa kêu xình xịch."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": [
              "tr",
              "ai",
              "n"
            ]
          },
          "say": "train",
          "find": "Find the train.",
          "difficulty": 1
        },
        {
          "id": "transport-airplane",
          "en": "airplane",
          "display": "Airplane",
          "vi": "máy bay",
          "emoji": "✈️",
          "riddle": "Which winged vehicle flies passengers across the sky?",
          "riddleVi": "Phương tiện có cánh nào chở hành khách bay qua bầu trời?",
          "examples": [
            {
              "en": "The airplane is in the sky.",
              "vi": "Máy bay ở trên trời."
            },
            {
              "en": "The airplane is fast.",
              "vi": "Máy bay bay rất nhanh."
            }
          ],
          "phonics": {
            "initial": "a",
            "chunks": null
          },
          "say": "airplane",
          "find": "Find the airplane.",
          "difficulty": 1
        },
        {
          "id": "transport-boat",
          "en": "boat",
          "display": "Boat",
          "vi": "con thuyền",
          "emoji": "⛵",
          "riddle": "Which small watercraft floats on a river or lake?",
          "riddleVi": "Phương tiện nhỏ nào nổi và đi lại trên sông hoặc hồ?",
          "examples": [
            {
              "en": "This is a small boat.",
              "vi": "Đây là một chiếc thuyền nhỏ."
            },
            {
              "en": "The boat is on the water.",
              "vi": "Chiếc thuyền ở trên mặt nước."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": [
              "b",
              "oa",
              "t"
            ]
          },
          "say": "boat",
          "find": "Find the boat.",
          "difficulty": 1
        },
        {
          "id": "transport-bicycle",
          "en": "bicycle",
          "display": "Bicycle",
          "vi": "xe đạp",
          "emoji": "🚲",
          "riddle": "Which two-wheeled vehicle do you move by pedaling with your feet?",
          "riddleVi": "Phương tiện hai bánh nào con di chuyển bằng cách đạp chân?",
          "examples": [
            {
              "en": "I ride a bicycle.",
              "vi": "Con đạp xe đạp."
            },
            {
              "en": "My bike is new.",
              "vi": "Xe đạp của con mới."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "bicycle",
          "find": "Find the bicycle.",
          "difficulty": 1
        },
        {
          "id": "transport-motorbike",
          "en": "motorbike",
          "display": "Motorbike",
          "vi": "xe máy",
          "emoji": "🏍️",
          "riddle": "Which fast two-wheeled vehicle has an engine and needs a helmet?",
          "riddleVi": "Phương tiện hai bánh chạy nhanh nào có động cơ và cần đội mũ bảo hiểm?",
          "examples": [
            {
              "en": "Dad has a motorbike.",
              "vi": "Bố có một cái xe máy."
            },
            {
              "en": "Wear a helmet.",
              "vi": "Hãy đội mũ bảo hiểm."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "motorbike",
          "find": "Find the motorbike.",
          "difficulty": 1
        },
        {
          "id": "transport-truck",
          "en": "truck",
          "display": "Truck",
          "vi": "xe tải",
          "emoji": "🚚",
          "riddle": "Which huge heavy vehicle carries boxes and goods on the highway?",
          "riddleVi": "Phương tiện khổng lồ nặng nề nào chở thùng hàng trên đường cao tốc?",
          "examples": [
            {
              "en": "This is a big truck.",
              "vi": "Đây là một chiếc xe tải to."
            },
            {
              "en": "The truck is heavy.",
              "vi": "Xe tải rất nặng."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "truck",
          "find": "Find the truck.",
          "difficulty": 2
        },
        {
          "id": "transport-helicopter",
          "en": "helicopter",
          "display": "Helicopter",
          "vi": "máy bay trực thăng",
          "emoji": "🚁",
          "riddle": "Which flying machine has spinning blades on top?",
          "riddleVi": "Chiếc máy bay nào có cánh quạt xoay tròn ở trên đỉnh?",
          "examples": [
            {
              "en": "I see a helicopter.",
              "vi": "Con thấy trực thăng."
            },
            {
              "en": "It flies high.",
              "vi": "Nó bay rất cao."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "helicopter",
          "find": "Find the helicopter.",
          "difficulty": 2
        },
        {
          "id": "transport-ship",
          "en": "ship",
          "display": "Ship",
          "vi": "con tàu lớn",
          "emoji": "🚢",
          "riddle": "Which giant vessel sails across the deep ocean?",
          "riddleVi": "Con tàu khổng lồ nào vượt qua đại dương sâu thẳm?",
          "examples": [
            {
              "en": "This is a large ship.",
              "vi": "Đây là một con tàu lớn."
            },
            {
              "en": "The ship is on the sea.",
              "vi": "Con tàu ở trên biển."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "sh",
              "i",
              "p"
            ]
          },
          "say": "ship",
          "find": "Find the ship.",
          "difficulty": 2
        },
        {
          "id": "transport-ambulance",
          "en": "ambulance",
          "display": "Ambulance",
          "vi": "xe cứu thương",
          "emoji": "🚑",
          "riddle": "Which fast white vehicle takes sick people to the hospital?",
          "riddleVi": "Chiếc xe màu trắng chạy nhanh nào chở người bệnh đến bệnh viện?",
          "examples": [
            {
              "en": "The ambulance is fast.",
              "vi": "Xe cứu thương chạy rất nhanh."
            },
            {
              "en": "The ambulance helps sick people.",
              "vi": "Xe cứu thương chở người bệnh đi bệnh viện."
            }
          ],
          "phonics": {
            "initial": "a",
            "chunks": null
          },
          "say": "ambulance",
          "find": "Find the ambulance.",
          "difficulty": 2
        },
        {
          "id": "transport-fire-truck",
          "en": "fire truck",
          "display": "Fire truck",
          "vi": "xe cứu hỏa",
          "emoji": "🚒",
          "riddle": "Which loud red vehicle carries water and ladders to fight flames?",
          "riddleVi": "Chiếc xe màu đỏ còi hú to nào chở nước và thang để dập lửa?",
          "examples": [
            {
              "en": "This is a red fire truck.",
              "vi": "Đây là xe cứu hỏa màu đỏ."
            },
            {
              "en": "Listen to the siren!",
              "vi": "Nghe tiếng còi hú kìa!"
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "fire truck",
          "find": "Find the fire truck.",
          "difficulty": 2
        },
        {
          "id": "transport-police-car",
          "en": "police car",
          "display": "Police car",
          "vi": "xe cảnh sát",
          "emoji": "🚓",
          "riddle": "Which patrol vehicle has flashing sirens to catch bad guys?",
          "riddleVi": "Chiếc xe tuần tra nào có đèn còi nhấp nháy để bắt kẻ xấu?",
          "examples": [
            {
              "en": "This is a police car.",
              "vi": "Đây là xe cảnh sát."
            },
            {
              "en": "The police car is blue and white.",
              "vi": "Xe cảnh sát màu xanh và trắng."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "police car",
          "find": "Find the police car.",
          "difficulty": 2
        },
        {
          "id": "transport-rocket",
          "en": "rocket",
          "display": "Rocket",
          "vi": "tên lửa",
          "emoji": "🚀",
          "riddle": "Which powerful vehicle blasts off into outer space?",
          "riddleVi": "Phương tiện cực mạnh nào phóng vút vào ngoài không gian vũ trụ?",
          "examples": [
            {
              "en": "The rocket goes into space.",
              "vi": "Tên lửa bay vào vũ trụ."
            },
            {
              "en": "The rocket is fast.",
              "vi": "Tên lửa bay rất nhanh."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "rocket",
          "find": "Find the rocket.",
          "difficulty": 2
        },
        {
          "id": "transport-van",
          "en": "van",
          "display": "Van",
          "vi": "xe van",
          "emoji": "🚐",
          "riddle": "Which vehicle is bigger than a car and carries many people?",
          "riddleVi": "Chiếc xe nào lớn hơn ô tô con và chở được nhiều người?",
          "examples": [
            {
              "en": "This is a white van.",
              "vi": "Đây là một chiếc xe van trắng."
            },
            {
              "en": "We go in the van.",
              "vi": "Cả nhà đi bằng xe van."
            }
          ],
          "phonics": {
            "initial": "v",
            "chunks": null
          },
          "say": "van",
          "find": "Find the van.",
          "difficulty": 3
        },
        {
          "id": "transport-scooter",
          "en": "scooter",
          "display": "Scooter",
          "vi": "xe trượt scooter",
          "emoji": "🛴",
          "riddle": "Which small two-wheeled ride do you push with one foot?",
          "riddleVi": "Chiếc xe hai bánh nhỏ nào con trượt đi bằng cách đẩy một chân?",
          "examples": [
            {
              "en": "I like my scooter.",
              "vi": "Con thích xe trượt của con."
            },
            {
              "en": "I ride my scooter fast.",
              "vi": "Con trượt xe thật nhanh."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "scooter",
          "find": "Find the scooter.",
          "difficulty": 2
        },
        {
          "id": "transport-taxi",
          "en": "taxi",
          "display": "Taxi",
          "vi": "xe tắc-xi",
          "emoji": "🚕",
          "riddle": "Which yellow car can you pay to drive you anywhere?",
          "riddleVi": "Chiếc xe màu vàng nào con có thể trả tiền để tài xế chở đi khắp nơi?",
          "examples": [
            {
              "en": "Call a taxi.",
              "vi": "Gọi một xe tắc-xi."
            },
            {
              "en": "The taxi is yellow.",
              "vi": "Xe tắc-xi màu vàng."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "taxi",
          "find": "Find the taxi.",
          "difficulty": 2
        },
        {
          "id": "transport-tractor",
          "en": "tractor",
          "display": "Tractor",
          "vi": "xe máy kéo",
          "emoji": "🚜",
          "riddle": "Which big-wheeled machine helps farmers pull heavy loads?",
          "riddleVi": "Chiếc máy có bánh xe cực lớn nào giúp bác nông dân kéo hàng nặng?",
          "examples": [
            {
              "en": "The tractor is on the farm.",
              "vi": "Xe máy kéo ở trang trại."
            },
            {
              "en": "The tractor is big.",
              "vi": "Xe máy kéo thật to."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "tractor",
          "find": "Find the tractor.",
          "difficulty": 3
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: I go by ... (Con đi bằng ...)",
          "level": 1,
          "examples": [
            {
              "en": "I go by bus.",
              "vi": "Con đi bằng xe buýt.",
              "emoji": "🚌"
            },
            {
              "en": "I go by car.",
              "vi": "Con đi bằng ô tô.",
              "emoji": "🚗"
            }
          ]
        },
        {
          "title": "Mẫu 2: Look at the ... (Hãy nhìn ...)",
          "level": 1,
          "examples": [
            {
              "en": "Look at the airplane.",
              "vi": "Nhìn cái máy bay kìa.",
              "emoji": "✈️"
            },
            {
              "en": "Look at the train.",
              "vi": "Nhìn đoàn tàu kìa.",
              "emoji": "🚂"
            }
          ]
        },
        {
          "title": "Mẫu 3: The ... is fast. (... thì nhanh.)",
          "level": 1,
          "examples": [
            {
              "en": "The rocket is fast.",
              "vi": "Tên lửa thì nhanh.",
              "emoji": "🚀"
            },
            {
              "en": "The taxi is fast.",
              "vi": "Xe taxi thì nhanh.",
              "emoji": "🚕"
            }
          ]
        },
        {
          "title": "Mẫu 4: Is it a ...? (Đó là ... phải không?)",
          "level": 2,
          "examples": [
            {
              "en": "Is it a boat?",
              "vi": "Đó là thuyền phải không?",
              "emoji": "⛵"
            },
            {
              "en": "Is it a truck?",
              "vi": "Đó là xe tải phải không?",
              "emoji": "🚚"
            }
          ]
        },
        {
          "title": "Mẫu 5: I see a ... (Con thấy một ...)",
          "level": 1,
          "examples": [
            {
              "en": "I see a fire truck.",
              "vi": "Con thấy xe cứu hỏa.",
              "emoji": "🚒"
            },
            {
              "en": "I see a bicycle.",
              "vi": "Con thấy một cái xe đạp.",
              "emoji": "🚲"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "I go to school by bus. My dad drives a red car. The bus is big and the car is fast.",
          "vi": "Con đi học bằng xe buýt. Bố con lái một chiếc ô tô đỏ. Xe buýt thì to và ô tô thì nhanh.",
          "level": 1
        },
        {
          "en": "Look at the sky! I see an airplane and a helicopter. They fly very high. I want to fly too!",
          "vi": "Nhìn lên trời kìa! Con thấy một cái máy bay và một chiếc trực thăng. Chúng bay rất cao. Con cũng muốn bay!",
          "level": 1
        },
        {
          "en": "On the river, I see a small boat. On the sea, I see a large ship. The train goes choo-choo on the bridge.",
          "vi": "Trên sông, con thấy một chiếc thuyền nhỏ. Trên biển, con thấy một con tàu lớn. Đoàn tàu kêu xình xịch trên cầu.",
          "level": 2
        }
      ]
    },
    {
      "id": "sports",
      "title": "Thể thao",
      "icon": "⚽",
      "olderOnly": false,
      "words": [
        {
          "id": "sports-football",
          "en": "football",
          "display": "Football",
          "vi": "bóng đá",
          "emoji": "🏃⚽",
          "riddle": "In which sport do you kick a round ball into a net?",
          "riddleVi": "Môn thể thao nào con dùng chân đá quả bóng tròn vào lưới?",
          "examples": [
            {
              "en": "We play football.",
              "vi": "Chúng con chơi bóng đá."
            },
            {
              "en": "I like football.",
              "vi": "Con thích bóng đá."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "football",
          "find": "Find football.",
          "difficulty": 1
        },
        {
          "id": "sports-basketball",
          "en": "basketball",
          "display": "Basketball",
          "vi": "bóng rổ",
          "emoji": "🏀",
          "riddle": "In which sport do you bounce and throw a ball into a hoop?",
          "riddleVi": "Môn thể thao nào con đập bóng và ném bóng vào rổ trên cao?",
          "examples": [
            {
              "en": "The basketball is big.",
              "vi": "Quả bóng rổ thật to."
            },
            {
              "en": "Throw the ball into the hoop!",
              "vi": "Ném bóng vào rổ nào!"
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "basketball",
          "find": "Find basketball.",
          "difficulty": 2
        },
        {
          "id": "sports-tennis",
          "en": "tennis",
          "display": "Tennis",
          "vi": "quần vợt",
          "emoji": "🎾",
          "riddle": "In which sport do you hit a small green ball with a racket?",
          "riddleVi": "Môn thể thao nào con dùng vợt đánh một quả bóng nhỏ màu xanh?",
          "examples": [
            {
              "en": "We play tennis.",
              "vi": "Chúng con chơi quần vợt."
            },
            {
              "en": "The tennis ball is green.",
              "vi": "Quả bóng quần vợt màu xanh."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "tennis",
          "find": "Find tennis.",
          "difficulty": 3
        },
        {
          "id": "sports-swimming",
          "en": "swimming",
          "display": "Swimming",
          "vi": "bơi lội",
          "emoji": "🏊",
          "riddle": "What sport do you do by moving through water?",
          "riddleVi": "Môn thể thao nào con thực hiện bằng cách di chuyển trong nước?",
          "examples": [
            {
              "en": "Go swimming.",
              "vi": "Đi bơi nào."
            },
            {
              "en": "I love swimming.",
              "vi": "Con yêu bơi lội."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "swimming",
          "find": "Who is swimming?",
          "difficulty": 1
        },
        {
          "id": "sports-running",
          "en": "running",
          "display": "Running",
          "vi": "chạy",
          "emoji": "🏃",
          "riddle": "What activity is moving as fast as you can on your legs?",
          "riddleVi": "Hoạt động nào là di chuyển nhanh hết sức bằng đôi chân?",
          "examples": [
            {
              "en": "Running is fun.",
              "vi": "Chạy thật vui."
            },
            {
              "en": "Run fast!",
              "vi": "Chạy nhanh nào!"
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "running",
          "find": "Who is running?",
          "difficulty": 1
        },
        {
          "id": "sports-jumping",
          "en": "jumping",
          "display": "Jumping",
          "vi": "nhảy",
          "emoji": "🤸",
          "riddle": "What action is pushing yourself off the ground into the air?",
          "riddleVi": "Hành động nào là bật người khỏi mặt đất lên không trung?",
          "examples": [
            {
              "en": "I like jumping.",
              "vi": "Con thích nhảy."
            },
            {
              "en": "Jump high!",
              "vi": "Nhảy cao nào!"
            }
          ],
          "phonics": {
            "initial": "j",
            "chunks": null
          },
          "say": "jumping",
          "find": "Who is jumping?",
          "difficulty": 1
        },
        {
          "id": "sports-kick",
          "en": "kick",
          "display": "Kick",
          "vi": "đá",
          "emoji": "🦶⚽",
          "riddle": "What action do you do with your foot to hit a ball?",
          "riddleVi": "Hành động nào con dùng bàn chân tác động vào quả bóng?",
          "examples": [
            {
              "en": "Kick the ball!",
              "vi": "Đá bóng nào!"
            },
            {
              "en": "That was a strong kick!",
              "vi": "Cú đá mạnh quá!"
            }
          ],
          "phonics": {
            "initial": "k",
            "chunks": [
              "k",
              "i",
              "ck"
            ]
          },
          "say": "kick",
          "find": "Show me: kick the ball!",
          "difficulty": 2
        },
        {
          "id": "sports-catch",
          "en": "catch",
          "display": "Catch",
          "vi": "bắt lấy",
          "emoji": "👐",
          "riddle": "What do you do with your hands when someone throws a ball to you?",
          "riddleVi": "Con làm gì bằng hai tay khi ai đó ném bóng về phía con?",
          "examples": [
            {
              "en": "Catch the ball!",
              "vi": "Bắt lấy quả bóng nào!"
            },
            {
              "en": "Good catch!",
              "vi": "Bắt tốt lắm!"
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "catch",
          "find": "Show me: catch the ball!",
          "difficulty": 2
        },
        {
          "id": "sports-team",
          "en": "team",
          "display": "Team",
          "vi": "một đội",
          "emoji": "🧑‍🤝‍🧑",
          "riddle": "What do you call players who play together?",
          "riddleVi": "Những người chơi cùng một bên gọi là gì?",
          "examples": [
            {
              "en": "We are a great team.",
              "vi": "Chúng con là một đội rất giỏi."
            },
            {
              "en": "We play together.",
              "vi": "Chúng con chơi cùng nhau."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "team",
          "find": "Find the team.",
          "difficulty": 3
        },
        {
          "id": "sports-goal",
          "en": "goal",
          "display": "Goal",
          "vi": "khung thành",
          "emoji": "🥅",
          "riddle": "Where do you kick the ball to score?",
          "riddleVi": "Con đá bóng vào đâu để ghi bàn?",
          "examples": [
            {
              "en": "I score a goal!",
              "vi": "Con ghi bàn rồi!"
            },
            {
              "en": "The ball goes into the goal.",
              "vi": "Bóng đi vào khung thành."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "goal",
          "find": "Find the goal.",
          "difficulty": 3
        },
        {
          "id": "sports-dancing",
          "en": "dancing",
          "display": "Dancing",
          "vi": "nhảy múa",
          "emoji": "💃",
          "riddle": "What fun activity is moving your body to music?",
          "riddleVi": "Hoạt động vui nhộn nào là cử động cơ thể theo điệu nhạc?",
          "examples": [
            {
              "en": "She is dancing.",
              "vi": "Cô ấy đang nhảy."
            },
            {
              "en": "I love dancing.",
              "vi": "Con yêu nhảy múa."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": null
          },
          "say": "dancing",
          "find": "Who is dancing?",
          "difficulty": 1
        },
        {
          "id": "sports-singing",
          "en": "singing",
          "display": "Singing",
          "vi": "hát",
          "emoji": "🎤",
          "riddle": "What do you do when you make musical sounds with your voice?",
          "riddleVi": "Con đang làm gì khi tạo ra âm thanh giai điệu bằng giọng nói?",
          "examples": [
            {
              "en": "I am singing a song.",
              "vi": "Con đang hát một bài."
            },
            {
              "en": "Sing with me!",
              "vi": "Hát cùng con nào!"
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "singing",
          "find": "Who is singing?",
          "difficulty": 1
        },
        {
          "id": "sports-climbing",
          "en": "climbing",
          "display": "Climbing",
          "vi": "leo trèo",
          "emoji": "🧗",
          "riddle": "What action do you do when you go up a tree or a rock wall?",
          "riddleVi": "Hành động nào con làm khi trèo lên một cái cây hoặc vách đá?",
          "examples": [
            {
              "en": "I am climbing a tree.",
              "vi": "Con đang leo cây."
            },
            {
              "en": "Be careful!",
              "vi": "Cẩn thận nhé!"
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "climbing",
          "find": "Who is climbing?",
          "difficulty": 2
        },
        {
          "id": "sports-walking",
          "en": "walking",
          "display": "Walking",
          "vi": "đi bộ",
          "emoji": "🚶",
          "riddle": "What slow, steady movement do you do on foot in the park?",
          "riddleVi": "Chuyển động chậm rãi, đều đặn nào con thực hiện bằng chân trong công viên?",
          "examples": [
            {
              "en": "I am walking in the park.",
              "vi": "Con đang đi bộ trong công viên."
            },
            {
              "en": "Walk with me!",
              "vi": "Đi bộ cùng con nào!"
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "walking",
          "find": "Who is walking?",
          "difficulty": 2
        },
        {
          "id": "sports-riding",
          "en": "riding",
          "display": "Riding",
          "vi": "cưỡi ngựa",
          "emoji": "🏇",
          "riddle": "What are you doing when you sit on a horse?",
          "riddleVi": "Con đang làm gì khi ngồi trên lưng ngựa?",
          "examples": [
            {
              "en": "I am riding a horse.",
              "vi": "Con đang cưỡi ngựa."
            },
            {
              "en": "I am riding a bike.",
              "vi": "Con đang đi xe đạp."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "riding",
          "find": "Who is riding?",
          "difficulty": 3
        },
        {
          "id": "sports-badminton",
          "en": "badminton",
          "display": "Badminton",
          "vi": "cầu lông",
          "emoji": "🏸",
          "riddle": "In which game do you hit a feathered shuttle with a racket?",
          "riddleVi": "Môn nào con dùng vợt đánh quả cầu có lông?",
          "examples": [
            {
              "en": "We play badminton.",
              "vi": "Chúng con chơi cầu lông."
            },
            {
              "en": "I like badminton.",
              "vi": "Con thích cầu lông."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "badminton",
          "find": "Find badminton.",
          "difficulty": 2
        },
        {
          "id": "sports-fishing",
          "en": "fishing",
          "display": "Fishing",
          "vi": "câu cá",
          "emoji": "🎣",
          "riddle": "What do you do with a rod and a line to catch fish?",
          "riddleVi": "Con làm gì bằng cần và dây để bắt cá?",
          "examples": [
            {
              "en": "We go fishing with Dad.",
              "vi": "Chúng con đi câu cá với bố."
            },
            {
              "en": "Fishing is quiet and fun.",
              "vi": "Câu cá vừa yên tĩnh vừa vui."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "fishing",
          "find": "Who is fishing?",
          "difficulty": 2
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: I like ... (Con thích ...)",
          "level": 1,
          "examples": [
            {
              "en": "I like football.",
              "vi": "Con thích bóng đá.",
              "emoji": "⚽"
            },
            {
              "en": "I like swimming.",
              "vi": "Con thích bơi lội.",
              "emoji": "🏊"
            }
          ]
        },
        {
          "title": "Mẫu 2: Can you ...? (Con có biết ... không?)",
          "level": 2,
          "examples": [
            {
              "en": "Can you kick the ball?",
              "vi": "Con có biết đá bóng không?",
              "emoji": "⚽"
            },
            {
              "en": "Can you jump high?",
              "vi": "Con có biết nhảy cao không?",
              "emoji": "🤸"
            }
          ]
        },
        {
          "title": "Mẫu 3: Let's ... (Cùng ... nào)",
          "level": 1,
          "examples": [
            {
              "en": "Let's play!",
              "vi": "Cùng chơi nào!",
              "emoji": "🛝🎈"
            },
            {
              "en": "Let's run!",
              "vi": "Cùng chạy nào!",
              "emoji": "🏃"
            }
          ]
        },
        {
          "title": "Mẫu 4: He/She is ... (Anh/Cô ấy đang ...)",
          "level": 1,
          "examples": [
            {
              "en": "He is running.",
              "vi": "Anh ấy đang chạy.",
              "emoji": "🏃"
            },
            {
              "en": "She is dancing.",
              "vi": "Cô ấy đang nhảy.",
              "emoji": "💃"
            }
          ]
        },
        {
          "title": "Mẫu 5: I can ... (Con có thể ...)",
          "level": 1,
          "examples": [
            {
              "en": "I can catch the ball.",
              "vi": "Con có thể bắt bóng.",
              "emoji": "👐"
            },
            {
              "en": "I can sing a song.",
              "vi": "Con có thể hát một bài.",
              "emoji": "🎤"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "We love sports! Siro plays football and kicks the ball. Bul plays basketball and throws the ball. We are a team!",
          "vi": "Chúng con yêu thể thao! Siro chơi bóng đá và đá bóng. Bul chơi bóng rổ và ném bóng. Chúng con là một đội!",
          "level": 2
        },
        {
          "en": "It is a sunny day. I go running and jumping in the park. My friend is jumping rope. We have fun!",
          "vi": "Hôm nay trời nắng. Con chạy và nhảy trong công viên. Bạn của con đang nhảy dây. Chúng con rất vui!",
          "level": 1
        },
        {
          "en": "I go to the swimming pool. I love swimming in the blue water. I want to win a gold trophy!",
          "vi": "Con đi đến hồ bơi. Con yêu bơi lội trong làn nước xanh. Con muốn giành được một chiếc cúp vàng!",
          "level": 2
        }
      ]
    },
    {
      "id": "actions",
      "title": "Hành động hằng ngày",
      "icon": "🙋",
      "olderOnly": false,
      "words": [
        {
          "id": "actions-eat",
          "en": "eat",
          "display": "Eat",
          "vi": "ăn",
          "emoji": "😋🍎",
          "riddle": "What do you do with rice and an apple?",
          "riddleVi": "Con làm gì với cơm và quả táo?",
          "examples": [
            {
              "en": "I eat rice.",
              "vi": "Con ăn cơm."
            },
            {
              "en": "Let's eat!",
              "vi": "Cùng ăn nào!"
            }
          ],
          "phonics": {
            "initial": "e",
            "chunks": [
              "ea",
              "t"
            ]
          },
          "say": "eat",
          "find": "Show me: eat!",
          "difficulty": 1
        },
        {
          "id": "actions-drink",
          "en": "drink",
          "display": "Drink",
          "vi": "uống",
          "emoji": "🧃🥤",
          "riddle": "What do you do with water when you are thirsty?",
          "riddleVi": "Khi khát, con làm gì với nước?",
          "examples": [
            {
              "en": "I drink water.",
              "vi": "Con uống nước."
            },
            {
              "en": "Drink your milk!",
              "vi": "Uống sữa đi con!"
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": [
              "d",
              "r",
              "i",
              "n",
              "k"
            ]
          },
          "say": "drink",
          "find": "Show me: drink!",
          "difficulty": 1
        },
        {
          "id": "actions-sleep",
          "en": "sleep",
          "display": "Sleep",
          "vi": "ngủ",
          "emoji": "😴",
          "riddle": "What do you do in your bed at night?",
          "riddleVi": "Ban đêm, con làm gì trên giường?",
          "examples": [
            {
              "en": "I sleep at night.",
              "vi": "Con ngủ vào ban đêm."
            },
            {
              "en": "Time to sleep!",
              "vi": "Đến giờ ngủ rồi!"
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "l",
              "ee",
              "p"
            ]
          },
          "say": "sleep",
          "find": "Show me: sleep!",
          "difficulty": 1
        },
        {
          "id": "actions-read",
          "en": "read",
          "display": "Read",
          "vi": "đọc",
          "emoji": "👀📖",
          "riddle": "What do you do with a book?",
          "riddleVi": "Con làm gì với một quyển sách?",
          "examples": [
            {
              "en": "I read a book.",
              "vi": "Con đọc sách."
            },
            {
              "en": "Mom reads to me.",
              "vi": "Mẹ đọc truyện cho con."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": [
              "r",
              "ea",
              "d"
            ]
          },
          "say": "read",
          "find": "Show me: read!",
          "difficulty": 2
        },
        {
          "id": "actions-write",
          "en": "write",
          "display": "Write",
          "vi": "viết",
          "emoji": "✍️",
          "riddle": "What do you do with a pencil in your notebook?",
          "riddleVi": "Con làm gì bằng bút chì trong quyển vở?",
          "examples": [
            {
              "en": "I write my name.",
              "vi": "Con viết tên của con."
            },
            {
              "en": "I can write!",
              "vi": "Con biết viết rồi!"
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "write",
          "find": "Show me: write!",
          "difficulty": 2
        },
        {
          "id": "actions-draw",
          "en": "draw",
          "display": "Draw",
          "vi": "vẽ",
          "emoji": "🎨",
          "riddle": "What do you do with crayons and paper to make a picture?",
          "riddleVi": "Con làm gì bằng bút sáp và giấy để có một bức tranh?",
          "examples": [
            {
              "en": "I draw a house.",
              "vi": "Con vẽ một ngôi nhà."
            },
            {
              "en": "Draw a star!",
              "vi": "Vẽ một ngôi sao nào!"
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": null
          },
          "say": "draw",
          "find": "Show me: draw!",
          "difficulty": 2
        },
        {
          "id": "actions-wash",
          "en": "wash",
          "display": "Wash",
          "vi": "rửa, tắm",
          "emoji": "🚿",
          "riddle": "What do you do with soap and water to get clean?",
          "riddleVi": "Con làm gì bằng xà phòng và nước để sạch sẽ?",
          "examples": [
            {
              "en": "I wash my hands.",
              "vi": "Con rửa tay."
            },
            {
              "en": "Wash your face!",
              "vi": "Rửa mặt nào!"
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "wash",
          "find": "Show me: wash!",
          "difficulty": 1
        },
        {
          "id": "actions-clap",
          "en": "clap",
          "display": "Clap",
          "vi": "vỗ tay",
          "emoji": "👏",
          "riddle": "What do you do with your hands when you are happy?",
          "riddleVi": "Khi vui, con làm gì bằng hai bàn tay?",
          "examples": [
            {
              "en": "Clap your hands!",
              "vi": "Vỗ tay nào!"
            },
            {
              "en": "We clap together.",
              "vi": "Cả lớp cùng vỗ tay."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": [
              "c",
              "l",
              "a",
              "p"
            ]
          },
          "say": "clap",
          "find": "Show me: clap your hands!",
          "difficulty": 1
        },
        {
          "id": "actions-wave",
          "en": "wave",
          "display": "Wave",
          "vi": "vẫy tay",
          "emoji": "👋",
          "riddle": "What do you do with your hand to say hello?",
          "riddleVi": "Con làm gì bằng tay để chào?",
          "examples": [
            {
              "en": "Wave hello!",
              "vi": "Vẫy tay chào nào!"
            },
            {
              "en": "I wave to my friend.",
              "vi": "Con vẫy tay với bạn."
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": [
              "w",
              "a",
              "v",
              "e"
            ]
          },
          "say": "wave",
          "find": "Show me: wave hello!",
          "difficulty": 1
        },
        {
          "id": "actions-hug",
          "en": "hug",
          "display": "Hug",
          "vi": "ôm",
          "emoji": "🤗",
          "riddle": "What do you do with your arms to show you love someone?",
          "riddleVi": "Con làm gì bằng hai cánh tay để thể hiện con yêu ai đó?",
          "examples": [
            {
              "en": "I hug my mother.",
              "vi": "Con ôm mẹ."
            },
            {
              "en": "Give me a hug!",
              "vi": "Ôm bố mẹ một cái nào!"
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": [
              "h",
              "u",
              "g"
            ]
          },
          "say": "hug",
          "find": "Show me: hug!",
          "difficulty": 1
        },
        {
          "id": "actions-stand",
          "en": "stand",
          "display": "Stand",
          "vi": "đứng",
          "emoji": "🧍",
          "riddle": "What do you do on your two feet?",
          "riddleVi": "Con làm gì trên hai bàn chân của mình?",
          "examples": [
            {
              "en": "Stand up!",
              "vi": "Đứng lên nào!"
            },
            {
              "en": "I stand in a line.",
              "vi": "Con đứng xếp hàng."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "t",
              "a",
              "n",
              "d"
            ]
          },
          "say": "stand",
          "find": "Show me: stand!",
          "difficulty": 2
        },
        {
          "id": "actions-look",
          "en": "look",
          "display": "Look",
          "vi": "nhìn",
          "emoji": "👀",
          "riddle": "What do you do with your eyes?",
          "riddleVi": "Con làm gì bằng đôi mắt?",
          "examples": [
            {
              "en": "Look at the bird!",
              "vi": "Nhìn con chim kìa!"
            },
            {
              "en": "I look at the sky.",
              "vi": "Con nhìn lên trời."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": [
              "l",
              "oo",
              "k"
            ]
          },
          "say": "look",
          "find": "Show me: look!",
          "difficulty": 1
        },
        {
          "id": "actions-listen",
          "en": "listen",
          "display": "Listen",
          "vi": "nghe",
          "emoji": "🎧",
          "riddle": "What do you do with your ears?",
          "riddleVi": "Con làm gì bằng đôi tai?",
          "examples": [
            {
              "en": "Listen to the music!",
              "vi": "Nghe nhạc nào!"
            },
            {
              "en": "I listen to my teacher.",
              "vi": "Con nghe cô giáo giảng."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": null
          },
          "say": "listen",
          "find": "Show me: listen!",
          "difficulty": 2
        },
        {
          "id": "actions-cook",
          "en": "cook",
          "display": "Cook",
          "vi": "nấu ăn",
          "emoji": "🧑‍🍳🍳",
          "riddle": "What does Mom do in the kitchen with a pot?",
          "riddleVi": "Mẹ làm gì trong bếp với cái nồi?",
          "examples": [
            {
              "en": "Mom cooks rice.",
              "vi": "Mẹ nấu cơm."
            },
            {
              "en": "We cook together.",
              "vi": "Cả nhà cùng nấu ăn."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": [
              "c",
              "oo",
              "k"
            ]
          },
          "say": "cook",
          "find": "Show me: cook!",
          "difficulty": 2
        },
        {
          "id": "actions-cry",
          "en": "cry",
          "display": "Cry",
          "vi": "khóc",
          "emoji": "😭",
          "riddle": "What do you do when tears come out of your eyes?",
          "riddleVi": "Con làm gì khi nước mắt chảy ra?",
          "examples": [
            {
              "en": "The baby is crying.",
              "vi": "Em bé đang khóc."
            },
            {
              "en": "Don't cry!",
              "vi": "Đừng khóc nữa nhé!"
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": [
              "c",
              "r",
              "y"
            ]
          },
          "say": "cry",
          "find": "Show me: cry!",
          "difficulty": 2
        },
        {
          "id": "actions-play",
          "en": "play",
          "display": "Play",
          "vi": "chơi",
          "emoji": "🛝🎈",
          "riddle": "What do you do with your friends and toys?",
          "riddleVi": "Con làm gì cùng các bạn và đồ chơi?",
          "examples": [
            {
              "en": "Let's play!",
              "vi": "Cùng chơi nào!"
            },
            {
              "en": "I play with my friend.",
              "vi": "Con chơi với bạn."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": [
              "p",
              "l",
              "ay"
            ]
          },
          "say": "play",
          "find": "Show me: play!",
          "difficulty": 1
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: I can ... (Con biết ...)",
          "level": 1,
          "examples": [
            {
              "en": "I can read.",
              "vi": "Con biết đọc.",
              "emoji": "👀📖"
            },
            {
              "en": "I can write.",
              "vi": "Con biết viết.",
              "emoji": "✍️"
            }
          ]
        },
        {
          "title": "Mẫu 2: Let's ...! (Cùng ... nào!)",
          "level": 1,
          "examples": [
            {
              "en": "Let's play!",
              "vi": "Cùng chơi nào!",
              "emoji": "🛝🎈"
            },
            {
              "en": "Let's eat!",
              "vi": "Cùng ăn nào!",
              "emoji": "😋🍎"
            }
          ]
        },
        {
          "title": "Mẫu 3: I ... every day. (Ngày nào con cũng ...)",
          "level": 1,
          "examples": [
            {
              "en": "I wash my hands every day.",
              "vi": "Ngày nào con cũng rửa tay.",
              "emoji": "🚿"
            },
            {
              "en": "I read every day.",
              "vi": "Ngày nào con cũng đọc sách.",
              "emoji": "👀📖"
            }
          ]
        },
        {
          "title": "Mẫu 4: ... with me! (... cùng con nhé!)",
          "level": 1,
          "examples": [
            {
              "en": "Draw with me!",
              "vi": "Vẽ cùng con nhé!",
              "emoji": "🎨"
            },
            {
              "en": "Clap with me!",
              "vi": "Vỗ tay cùng con nhé!",
              "emoji": "👏"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "In the morning, Siro washes up and eats breakfast. Bul drinks a glass of milk. Then they wave goodbye and go to school.",
          "vi": "Buổi sáng, Siro rửa mặt và ăn sáng. Bul uống một cốc sữa. Rồi hai anh em vẫy tay chào và đi học.",
          "level": 1
        },
        {
          "en": "At school, we read books and write in our notebooks. We draw pictures with crayons. The teacher claps for us!",
          "vi": "Ở trường, chúng con đọc sách và viết vào vở. Chúng con vẽ tranh bằng bút sáp. Cô giáo vỗ tay khen chúng con!",
          "level": 2
        },
        {
          "en": "At night, Mom reads a story to Siro and Bul. Milo and Cola listen too. Then we hug Mom and Dad and sleep. Good night!",
          "vi": "Buổi tối, mẹ đọc truyện cho Siro và Bul. Gấu Milo và gấu Cola cũng lắng nghe. Rồi hai anh em ôm bố mẹ và đi ngủ. Chúc ngủ ngon!",
          "level": 1
        }
      ]
    },
    {
      "id": "shapes-sizes",
      "title": "Hình khối và kích thước",
      "icon": "🔺",
      "olderOnly": false,
      "words": [
        {
          "id": "shapes-sizes-circle",
          "en": "circle",
          "display": "Circle",
          "vi": "hình tròn",
          "emoji": "⭕",
          "riddle": "Which shape is completely round like a wheel or the sun?",
          "riddleVi": "Hình nào tròn xoe như bánh xe hoặc ông mặt trời?",
          "examples": [
            {
              "en": "I draw a red circle.",
              "vi": "Con vẽ một hình tròn đỏ."
            },
            {
              "en": "The sun looks like a circle.",
              "vi": "Mặt trời trông như hình tròn."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "circle",
          "find": "Find the circle.",
          "difficulty": 1
        },
        {
          "id": "shapes-sizes-square",
          "en": "square",
          "display": "Square",
          "vi": "hình vuông",
          "emoji": "🟦",
          "riddle": "Which shape has four equal straight sides?",
          "riddleVi": "Hình nào có bốn cạnh thẳng dài bằng nhau?",
          "examples": [
            {
              "en": "Draw a square!",
              "vi": "Vẽ một hình vuông nào!"
            },
            {
              "en": "This box is a square shape.",
              "vi": "Cái hộp này hình vuông."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "square",
          "find": "Find the square.",
          "difficulty": 1
        },
        {
          "id": "shapes-sizes-triangle",
          "en": "triangle",
          "display": "Triangle",
          "vi": "hình tam giác",
          "emoji": "🔺",
          "riddle": "Which shape has only three sides and three corners?",
          "riddleVi": "Hình nào chỉ có ba cạnh và ba góc nhọn?",
          "examples": [
            {
              "en": "This is a small triangle.",
              "vi": "Đây là một hình tam giác nhỏ."
            },
            {
              "en": "It has three sides.",
              "vi": "Nó có ba cạnh."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "triangle",
          "find": "Find the triangle.",
          "difficulty": 1
        },
        {
          "id": "shapes-sizes-rectangle",
          "en": "rectangle",
          "display": "Rectangle",
          "vi": "hình chữ nhật",
          "emoji": "🟩🟩",
          "riddle": "Which four-sided shape looks like a door or a book?",
          "riddleVi": "Hình bốn cạnh nào trông giống cánh cửa hoặc quyển sách?",
          "examples": [
            {
              "en": "The door is a rectangle.",
              "vi": "Cánh cửa hình chữ nhật."
            },
            {
              "en": "This rectangle is long.",
              "vi": "Hình chữ nhật này dài."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "rectangle",
          "find": "Find the rectangle.",
          "difficulty": 2
        },
        {
          "id": "shapes-sizes-heart",
          "en": "heart",
          "display": "Heart",
          "vi": "trái tim",
          "emoji": "❤️",
          "riddle": "Which red shape is a symbol of love?",
          "riddleVi": "Hình màu đỏ nào là biểu tượng của tình yêu thương?",
          "examples": [
            {
              "en": "I draw a red heart.",
              "vi": "Con vẽ một trái tim đỏ."
            },
            {
              "en": "I love you!",
              "vi": "Con yêu bố mẹ!"
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "heart",
          "find": "Find the heart.",
          "difficulty": 1
        },
        {
          "id": "shapes-sizes-diamond",
          "en": "diamond",
          "display": "Diamond",
          "vi": "hình thoi",
          "emoji": "🔷",
          "riddle": "Which shape looks like a kite with four sides?",
          "riddleVi": "Hình bốn cạnh nào trông giống chiếc diều?",
          "examples": [
            {
              "en": "This diamond is shiny.",
              "vi": "Hình thoi này lấp lánh."
            },
            {
              "en": "A kite can look like a diamond.",
              "vi": "Cái diều có thể trông như hình thoi."
            }
          ],
          "phonics": {
            "initial": "d",
            "chunks": null
          },
          "say": "diamond",
          "find": "Find the diamond.",
          "difficulty": 3
        },
        {
          "id": "shapes-sizes-big",
          "en": "big",
          "display": "Big",
          "vi": "to",
          "emoji": "🦣",
          "riddle": "What word describes something huge like an elephant?",
          "riddleVi": "Từ nào miêu tả thứ gì đó khổng lồ như con voi?",
          "examples": [
            {
              "en": "The elephant is big.",
              "vi": "Con voi thật to."
            },
            {
              "en": "This is a big house.",
              "vi": "Đây là một ngôi nhà lớn."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": [
              "b",
              "i",
              "g"
            ]
          },
          "say": "big",
          "find": "Which one is big?",
          "difficulty": 1
        },
        {
          "id": "shapes-sizes-small",
          "en": "small",
          "display": "Small",
          "vi": "nhỏ",
          "emoji": "🐜",
          "riddle": "What word describes something tiny like an ant?",
          "riddleVi": "Từ nào miêu tả thứ gì đó tí hon như con kiến?",
          "examples": [
            {
              "en": "The ant is small.",
              "vi": "Con kiến thật nhỏ."
            },
            {
              "en": "This is a small toy.",
              "vi": "Đây là một món đồ chơi nhỏ."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "small",
          "find": "Which one is small?",
          "difficulty": 1
        },
        {
          "id": "shapes-sizes-tall",
          "en": "tall",
          "display": "Tall",
          "vi": "cao",
          "emoji": "🗼",
          "riddle": "What word describes something very high like a giraffe?",
          "riddleVi": "Từ nào miêu tả thứ gì đó rất cao như hươu cao cổ?",
          "examples": [
            {
              "en": "The giraffe is tall.",
              "vi": "Hươu cao cổ thật cao."
            },
            {
              "en": "This is a tall tree.",
              "vi": "Đây là một cái cây cao."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "tall",
          "find": "Which one is tall?",
          "difficulty": 2
        },
        {
          "id": "shapes-sizes-short",
          "en": "short",
          "display": "Short",
          "vi": "ngắn",
          "emoji": "🤏",
          "riddle": "What word is the opposite of long?",
          "riddleVi": "Từ nào trái nghĩa với dài?",
          "examples": [
            {
              "en": "The pencil is short.",
              "vi": "Cây bút chì thật ngắn."
            },
            {
              "en": "This rope is short.",
              "vi": "Sợi dây này ngắn."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "short",
          "find": "Which one is short?",
          "difficulty": 3
        },
        {
          "id": "shapes-sizes-long",
          "en": "long",
          "display": "Long",
          "vi": "dài",
          "emoji": "🐍📏",
          "riddle": "What word describes a snake or a ruler from end to end?",
          "riddleVi": "Từ nào miêu tả con rắn hoặc cái thước từ đầu này tới đầu kia?",
          "examples": [
            {
              "en": "The snake is long.",
              "vi": "Con rắn thật dài."
            },
            {
              "en": "This is a long ruler.",
              "vi": "Đây là một cái thước dài."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": [
              "l",
              "o",
              "ng"
            ]
          },
          "say": "long",
          "find": "Which one is long?",
          "difficulty": 2
        },
        {
          "id": "shapes-sizes-round",
          "en": "round",
          "display": "Round",
          "vi": "tròn",
          "emoji": "🍩",
          "riddle": "What word describes the shape of a ball with no corners?",
          "riddleVi": "Từ nào miêu tả hình dáng quả bóng không có góc cạnh?",
          "examples": [
            {
              "en": "The ball is round.",
              "vi": "Quả bóng hình tròn."
            },
            {
              "en": "The moon is round.",
              "vi": "Mặt trăng hình tròn."
            }
          ],
          "phonics": {
            "initial": "r",
            "chunks": null
          },
          "say": "round",
          "find": "Which one is round?",
          "difficulty": 2
        },
        {
          "id": "shapes-sizes-heavy",
          "en": "heavy",
          "display": "Heavy",
          "vi": "nặng",
          "emoji": "🏋️",
          "riddle": "What word describes a huge rock that is hard to lift?",
          "riddleVi": "Từ nào miêu tả tảng đá khổng lồ rất khó nhấc lên?",
          "examples": [
            {
              "en": "The rock is heavy.",
              "vi": "Hòn đá thật nặng."
            },
            {
              "en": "This box is heavy.",
              "vi": "Cái hộp này nặng."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "heavy",
          "find": "Which one is heavy?",
          "difficulty": 3
        },
        {
          "id": "shapes-sizes-light",
          "en": "light",
          "display": "Light",
          "vi": "nhẹ",
          "emoji": "🪶",
          "riddle": "What word describes a soft feather that is super easy to lift?",
          "riddleVi": "Từ nào miêu tả chiếc lông vũ mềm cực kỳ dễ nhấc lên?",
          "examples": [
            {
              "en": "The feather is light.",
              "vi": "Cái lông vũ thật nhẹ."
            },
            {
              "en": "My bag is light.",
              "vi": "Cặp của con nhẹ."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": null
          },
          "say": "light",
          "find": "Which one is light?",
          "difficulty": 3
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: What shape is it? (Nó là hình gì?)",
          "level": 2,
          "examples": [
            {
              "en": "What shape is the ball?",
              "vi": "Quả bóng hình gì?",
              "emoji": "⚽"
            },
            {
              "en": "It is a circle.",
              "vi": "Nó là hình tròn.",
              "emoji": "⭕"
            }
          ]
        },
        {
          "title": "Mẫu 2: The ... is ... (Cái ... thì ...)",
          "level": 1,
          "examples": [
            {
              "en": "The tree is tall.",
              "vi": "Cái cây thì cao.",
              "emoji": "🌳"
            },
            {
              "en": "The book is big.",
              "vi": "Cuốn sách thì to.",
              "emoji": "📖"
            }
          ]
        },
        {
          "title": "Mẫu 3: Draw a ... (Hãy vẽ một ...)",
          "level": 1,
          "examples": [
            {
              "en": "Draw a big star.",
              "vi": "Hãy vẽ một ngôi sao lớn.",
              "emoji": "⭐"
            },
            {
              "en": "Draw a red heart.",
              "vi": "Hãy vẽ một trái tim đỏ.",
              "emoji": "❤️"
            }
          ]
        },
        {
          "title": "Mẫu 4: Is it ...? (Nó có ... không?)",
          "level": 2,
          "examples": [
            {
              "en": "Is it small?",
              "vi": "Nó có nhỏ không?",
              "emoji": "🐜"
            },
            {
              "en": "Is it heavy?",
              "vi": "Nó có nặng không?",
              "emoji": "🪨"
            }
          ]
        },
        {
          "title": "Mẫu 5: I see a ... (Con thấy một ...)",
          "level": 1,
          "examples": [
            {
              "en": "I see a long snake.",
              "vi": "Con thấy một con rắn dài.",
              "emoji": "🐍"
            },
            {
              "en": "I see a round clock.",
              "vi": "Con thấy một cái đồng hồ tròn.",
              "emoji": "⏰"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "I love drawing! I draw a yellow circle for the sun. I draw a green triangle for the tree. My picture is very beautiful.",
          "vi": "Con yêu vẽ tranh! Con vẽ một hình tròn vàng làm mặt trời. Con vẽ một hình tam giác xanh làm cái cây. Bức tranh của con thật đẹp.",
          "level": 1
        },
        {
          "en": "Look at the animals. The elephant is big and heavy. The ant is small and light. The giraffe is very tall.",
          "vi": "Hãy nhìn các loài vật kìa. Con voi thì to và nặng. Con kiến thì nhỏ và nhẹ. Con hươu cao cổ thì rất cao.",
          "level": 2
        },
        {
          "en": "In my house, the door is a rectangle. The window is a square. I have a round ball under my bed. Shapes are everywhere!",
          "vi": "Trong nhà con, cửa ra vào là hình chữ nhật. Cửa sổ là hình vuông. Con có một quả bóng tròn dưới gầm giường. Hình khối ở khắp mọi nơi!",
          "level": 2
        }
      ]
    },
    {
      "id": "feelings",
      "title": "Cảm xúc",
      "icon": "😄",
      "olderOnly": false,
      "words": [
        {
          "id": "feelings-happy",
          "en": "happy",
          "display": "Happy",
          "vi": "vui",
          "emoji": "😄",
          "riddle": "How do you feel when you are smiling and having fun?",
          "riddleVi": "Con cảm thấy thế nào khi đang mỉm cười và vui chơi?",
          "examples": [
            {
              "en": "I am happy.",
              "vi": "Con đang vui."
            },
            {
              "en": "He is a happy boy.",
              "vi": "Bạn ấy là một cậu bé vui vẻ."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "happy",
          "find": "Who is happy?",
          "difficulty": 1
        },
        {
          "id": "feelings-sad",
          "en": "sad",
          "display": "Sad",
          "vi": "buồn",
          "emoji": "😢",
          "riddle": "How do you feel when you want to cry?",
          "riddleVi": "Con cảm thấy thế nào khi muốn bật khóc?",
          "examples": [
            {
              "en": "Don't be sad.",
              "vi": "Đừng buồn nhé."
            },
            {
              "en": "I feel sad.",
              "vi": "Con thấy buồn."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "a",
              "d"
            ]
          },
          "say": "sad",
          "find": "Who is sad?",
          "difficulty": 1
        },
        {
          "id": "feelings-angry",
          "en": "angry",
          "display": "Angry",
          "vi": "tức giận",
          "emoji": "😡",
          "riddle": "How do you feel when you are very mad and frowning?",
          "riddleVi": "Con cảm thấy thế nào khi rất bực bội và nhíu mày?",
          "examples": [
            {
              "en": "He is angry.",
              "vi": "Cậu ấy đang giận."
            },
            {
              "en": "Stop being angry.",
              "vi": "Đừng giận nữa nhé."
            }
          ],
          "phonics": {
            "initial": "a",
            "chunks": null
          },
          "say": "angry",
          "find": "Who is angry?",
          "difficulty": 1
        },
        {
          "id": "feelings-scared",
          "en": "scared",
          "display": "Scared",
          "vi": "sợ",
          "emoji": "😨",
          "riddle": "How do you feel when you see a spooky spider in the dark?",
          "riddleVi": "Con cảm thấy thế nào khi nhìn thấy một con nhện đáng sợ trong bóng tối?",
          "examples": [
            {
              "en": "I am scared.",
              "vi": "Con thấy sợ."
            },
            {
              "en": "I am scared of spiders.",
              "vi": "Con sợ nhện."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "scared",
          "find": "Who is scared?",
          "difficulty": 1
        },
        {
          "id": "feelings-sleepy",
          "en": "sleepy",
          "display": "Sleepy",
          "vi": "buồn ngủ",
          "emoji": "🥱",
          "riddle": "How do you feel when you yawn and want to go to bed?",
          "riddleVi": "Con cảm thấy thế nào khi ngáp dài và muốn đi ngủ?",
          "examples": [
            {
              "en": "I am sleepy.",
              "vi": "Con buồn ngủ."
            },
            {
              "en": "Go to bed.",
              "vi": "Đi ngủ thôi nào."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "sleepy",
          "find": "Who is sleepy?",
          "difficulty": 1
        },
        {
          "id": "feelings-hungry",
          "en": "hungry",
          "display": "Hungry",
          "vi": "đói",
          "emoji": "🤤",
          "riddle": "How do you feel when your tummy rumbles for food?",
          "riddleVi": "Con cảm thấy thế nào khi bụng kêu ọc ọc đòi ăn?",
          "examples": [
            {
              "en": "I am hungry.",
              "vi": "Con đói bụng."
            },
            {
              "en": "I want to eat.",
              "vi": "Con muốn ăn."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "hungry",
          "find": "Who is hungry?",
          "difficulty": 1
        },
        {
          "id": "feelings-thirsty",
          "en": "thirsty",
          "display": "Thirsty",
          "vi": "khát",
          "emoji": "🥤",
          "riddle": "How do you feel when your mouth is dry and you want water?",
          "riddleVi": "Con cảm thấy thế nào khi miệng khô khốc và muốn uống nước?",
          "examples": [
            {
              "en": "I am thirsty.",
              "vi": "Con khát nước."
            },
            {
              "en": "I want to drink water.",
              "vi": "Con muốn uống nước."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "thirsty",
          "find": "Who is thirsty?",
          "difficulty": 2
        },
        {
          "id": "feelings-tired",
          "en": "tired",
          "display": "Tired",
          "vi": "mệt",
          "emoji": "😫",
          "riddle": "How do you feel after running a long race and needing rest?",
          "riddleVi": "Con cảm thấy thế nào sau khi chạy một chặng dài và cần nghỉ ngơi?",
          "examples": [
            {
              "en": "I am tired.",
              "vi": "Con mệt quá."
            },
            {
              "en": "Let's rest now.",
              "vi": "Nghỉ ngơi thôi nào."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "tired",
          "find": "Who is tired?",
          "difficulty": 2
        },
        {
          "id": "feelings-brave",
          "en": "brave",
          "display": "Brave",
          "vi": "dũng cảm",
          "emoji": "🦸",
          "riddle": "What word describes a superhero who is not afraid?",
          "riddleVi": "Từ nào miêu tả một siêu anh hùng không biết sợ hãi?",
          "examples": [
            {
              "en": "He is a brave hero.",
              "vi": "Anh ấy là một anh hùng dũng cảm."
            },
            {
              "en": "Be brave!",
              "vi": "Dũng cảm lên nào!"
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "brave",
          "find": "Who is brave?",
          "difficulty": 3
        },
        {
          "id": "feelings-kind",
          "en": "kind",
          "display": "Kind",
          "vi": "tốt bụng",
          "emoji": "🤝",
          "riddle": "What word describes someone who shares and helps others?",
          "riddleVi": "Từ nào miêu tả người biết chia sẻ và giúp đỡ người khác?",
          "examples": [
            {
              "en": "She is kind.",
              "vi": "Cô ấy tốt bụng."
            },
            {
              "en": "Be kind to your friends!",
              "vi": "Hãy tốt với bạn bè nhé!"
            }
          ],
          "phonics": {
            "initial": "k",
            "chunks": null
          },
          "say": "kind",
          "find": "Who is kind?",
          "difficulty": 3
        },
        {
          "id": "feelings-funny",
          "en": "funny",
          "display": "Funny",
          "vi": "vui nhộn",
          "emoji": "🤡",
          "riddle": "What word describes a silly clown who makes everyone laugh?",
          "riddleVi": "Từ nào miêu tả chú hề ngộ nghĩnh làm mọi người cười vang?",
          "examples": [
            {
              "en": "The clown is funny.",
              "vi": "Chú hề thật vui nhộn."
            },
            {
              "en": "This is a funny story.",
              "vi": "Đây là một câu chuyện vui."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "funny",
          "find": "Who is funny?",
          "difficulty": 2
        },
        {
          "id": "feelings-quiet",
          "en": "quiet",
          "display": "Quiet",
          "vi": "yên lặng",
          "emoji": "🤫",
          "riddle": "How should you be in a library?",
          "riddleVi": "Khi ở trong thư viện, con cần thế nào?",
          "examples": [
            {
              "en": "Be quiet, please.",
              "vi": "Giữ yên lặng nhé."
            },
            {
              "en": "The library is quiet.",
              "vi": "Thư viện thật yên tĩnh."
            }
          ],
          "phonics": {
            "initial": "q",
            "chunks": null
          },
          "say": "quiet",
          "find": "Which one is quiet?",
          "difficulty": 3
        },
        {
          "id": "feelings-loud",
          "en": "loud",
          "display": "Loud",
          "vi": "ồn ào",
          "emoji": "📢",
          "riddle": "What word describes music or a voice with very high volume?",
          "riddleVi": "Từ nào miêu tả tiếng nhạc hoặc giọng nói có âm lượng rất to?",
          "examples": [
            {
              "en": "The music is loud.",
              "vi": "Nhạc to quá."
            },
            {
              "en": "Don't be too loud!",
              "vi": "Đừng ồn quá nhé!"
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": null
          },
          "say": "loud",
          "find": "Which one is loud?",
          "difficulty": 3
        },
        {
          "id": "feelings-smart",
          "en": "smart",
          "display": "Smart",
          "vi": "thông minh",
          "emoji": "🧠",
          "riddle": "What word describes a student who solves hard puzzles fast?",
          "riddleVi": "Từ nào miêu tả bạn học sinh giải các câu đố khó rất nhanh?",
          "examples": [
            {
              "en": "You are a smart student.",
              "vi": "Con là một học sinh thông minh."
            },
            {
              "en": "You are smart!",
              "vi": "Con thật thông minh!"
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "smart",
          "find": "Who is smart?",
          "difficulty": 3
        },
        {
          "id": "feelings-pretty",
          "en": "pretty",
          "display": "Pretty",
          "vi": "xinh",
          "emoji": "💐",
          "riddle": "What word describes a lovely flower or a beautiful dress?",
          "riddleVi": "Từ nào miêu tả một bông hoa xinh xắn hay chiếc váy đẹp?",
          "examples": [
            {
              "en": "The flower is pretty.",
              "vi": "Bông hoa thật xinh."
            },
            {
              "en": "She is pretty.",
              "vi": "Cô ấy thật xinh."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "pretty",
          "find": "Which one is pretty?",
          "difficulty": 2
        },
        {
          "id": "feelings-good",
          "en": "good",
          "display": "Good",
          "vi": "ngoan",
          "emoji": "👍",
          "riddle": "What word describes a well-behaved child who does a great job?",
          "riddleVi": "Từ nào miêu tả một em bé ngoan ngoãn làm việc rất tốt?",
          "examples": [
            {
              "en": "You are a good boy.",
              "vi": "Con là một cậu bé ngoan."
            },
            {
              "en": "Good job!",
              "vi": "Làm tốt lắm!"
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": null
          },
          "say": "good",
          "find": "Show me: good!",
          "difficulty": 2
        },
        {
          "id": "feelings-bad",
          "en": "bad",
          "display": "Bad",
          "vi": "không ngoan",
          "emoji": "👎",
          "riddle": "What word is the opposite of good?",
          "riddleVi": "Từ nào trái nghĩa với ngoan và tốt?",
          "examples": [
            {
              "en": "This smell is bad.",
              "vi": "Mùi này khó chịu quá."
            },
            {
              "en": "That is not a good idea.",
              "vi": "Đó không phải ý hay đâu."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "bad",
          "find": "Show me: bad!",
          "difficulty": 3
        },
        {
          "id": "feelings-surprised",
          "en": "surprised",
          "display": "Surprised",
          "vi": "ngạc nhiên",
          "emoji": "😲",
          "riddle": "How do you feel when something unexpected suddenly happens?",
          "riddleVi": "Con cảm thấy thế nào khi có chuyện bất ngờ đột nhiên xảy ra?",
          "examples": [
            {
              "en": "I am surprised!",
              "vi": "Con ngạc nhiên quá!"
            },
            {
              "en": "She looks surprised.",
              "vi": "Cô ấy trông rất ngạc nhiên."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "surprised",
          "find": "Who is surprised?",
          "difficulty": 3
        },
        {
          "id": "feelings-silly",
          "en": "silly",
          "display": "Silly",
          "vi": "nhí nhố",
          "emoji": "🤪",
          "riddle": "What word describes making goofy faces and acting playful?",
          "riddleVi": "Từ nào miêu tả việc làm mặt xấu tinh nghịch và nhí nhố?",
          "examples": [
            {
              "en": "I make a silly face.",
              "vi": "Con làm mặt nhí nhố."
            },
            {
              "en": "You are silly!",
              "vi": "Con nhí nhố quá đi!"
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "silly",
          "find": "Who is silly?",
          "difficulty": 3
        },
        {
          "id": "feelings-hot",
          "en": "hot",
          "display": "Hot",
          "vi": "nóng",
          "emoji": "🥵",
          "riddle": "How do you feel under the sun in summer?",
          "riddleVi": "Con thấy thế nào khi đứng dưới nắng mùa hè?",
          "examples": [
            {
              "en": "I am hot.",
              "vi": "Con nóng quá."
            },
            {
              "en": "The soup is hot.",
              "vi": "Bát súp đang nóng."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": [
              "h",
              "o",
              "t"
            ]
          },
          "say": "hot",
          "find": "Who is hot?",
          "difficulty": 1
        },
        {
          "id": "feelings-cold",
          "en": "cold",
          "display": "Cold",
          "vi": "lạnh",
          "emoji": "🥶",
          "riddle": "How do you feel in winter without a jacket?",
          "riddleVi": "Con thấy thế nào vào mùa đông khi không mặc áo khoác?",
          "examples": [
            {
              "en": "I am cold.",
              "vi": "Con lạnh quá."
            },
            {
              "en": "The water is cold.",
              "vi": "Nước thật lạnh."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": [
              "c",
              "o",
              "l",
              "d"
            ]
          },
          "say": "cold",
          "find": "Who is cold?",
          "difficulty": 1
        },
        {
          "id": "feelings-sick",
          "en": "sick",
          "display": "Sick",
          "vi": "ốm",
          "emoji": "🤒",
          "riddle": "How do you feel when you have a fever and need the doctor?",
          "riddleVi": "Con thấy thế nào khi bị sốt và cần đi khám?",
          "examples": [
            {
              "en": "I feel sick today.",
              "vi": "Hôm nay con thấy ốm."
            },
            {
              "en": "Mom takes care of me when I am sick.",
              "vi": "Khi con ốm, mẹ chăm sóc con."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "i",
              "ck"
            ]
          },
          "say": "sick",
          "find": "Who is sick?",
          "difficulty": 1
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: How do you feel? (Con cảm thấy thế nào?)",
          "level": 2,
          "examples": [
            {
              "en": "How do you feel today?",
              "vi": "Hôm nay con thấy thế nào?",
              "emoji": "❓"
            },
            {
              "en": "I am happy.",
              "vi": "Con đang rất vui.",
              "emoji": "😄"
            }
          ]
        },
        {
          "title": "Mẫu 2: Are you ...? (Con có ... không?)",
          "level": 2,
          "examples": [
            {
              "en": "Are you hungry?",
              "vi": "Con có đói không?",
              "emoji": "🤤"
            },
            {
              "en": "Are you tired?",
              "vi": "Con có mệt không?",
              "emoji": "😫"
            }
          ]
        },
        {
          "title": "Mẫu 3: He/She is ... (Anh/Cô ấy thì ...)",
          "level": 1,
          "examples": [
            {
              "en": "He is very brave.",
              "vi": "Anh ấy rất dũng cảm.",
              "emoji": "🦸"
            },
            {
              "en": "She is a kind girl.",
              "vi": "Cô ấy là một cô bé tốt bụng.",
              "emoji": "🤝"
            }
          ]
        },
        {
          "title": "Mẫu 4: Don't be ... (Đừng ... nhé)",
          "level": 1,
          "examples": [
            {
              "en": "Don't be sad.",
              "vi": "Đừng buồn nhé.",
              "emoji": "😢"
            },
            {
              "en": "Don't be scared.",
              "vi": "Đừng sợ hãi nhé.",
              "emoji": "😨"
            }
          ]
        },
        {
          "title": "Mẫu 5: You are ... (Con thật là ...)",
          "level": 1,
          "examples": [
            {
              "en": "You are so smart!",
              "vi": "Con thật thông minh!",
              "emoji": "🧠"
            },
            {
              "en": "You are a good boy.",
              "vi": "Con là cậu bé ngoan.",
              "emoji": "👍"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "Today I am happy. I go to the park and play with friends. We are funny and loud. It is a nice day!",
          "vi": "Hôm nay con rất vui. Con đi công viên và chơi với các bạn. Chúng con nhí nhố và ồn ào. Thật là ngày tốt lành!",
          "level": 1
        },
        {
          "en": "I am hungry and thirsty. I want to eat an apple and drink water. After eating, I am not sad.",
          "vi": "Con thấy đói và khát. Con muốn ăn táo và uống nước. Sau khi ăn xong, con không còn thấy buồn nữa.",
          "level": 1
        },
        {
          "en": "Be brave! Don't be scared of the dark. I have a kind mother. She tells a funny story. Now I am sleepy.",
          "vi": "Hãy dũng cảm lên! Đừng sợ bóng tối. Con có người mẹ tốt bụng. Mẹ kể chuyện vui. Giờ con buồn ngủ rồi.",
          "level": 2
        }
      ]
    },
    {
      "id": "time",
      "title": "Thời gian",
      "icon": "⏰",
      "olderOnly": true,
      "words": [
        {
          "id": "time-morning",
          "en": "morning",
          "display": "Morning",
          "vi": "buổi sáng",
          "emoji": "🌅",
          "riddle": "Which part of the day is when the sun rises and you wake up?",
          "riddleVi": "Buổi nào trong ngày khi mặt trời mọc và con thức dậy?",
          "examples": [
            {
              "en": "Good morning!",
              "vi": "Chào buổi sáng!"
            },
            {
              "en": "I wake up in the morning.",
              "vi": "Con thức dậy vào buổi sáng."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "morning",
          "find": "Show me the morning.",
          "difficulty": 1
        },
        {
          "id": "time-afternoon",
          "en": "afternoon",
          "display": "Afternoon",
          "vi": "buổi chiều",
          "emoji": "🌞",
          "riddle": "Which part of the day comes right after lunchtime?",
          "riddleVi": "Buổi nào trong ngày đến ngay sau giờ ăn trưa?",
          "examples": [
            {
              "en": "Good afternoon!",
              "vi": "Chào buổi chiều!"
            },
            {
              "en": "I play in the afternoon.",
              "vi": "Con chơi vào buổi chiều."
            }
          ],
          "phonics": {
            "initial": "a",
            "chunks": null
          },
          "say": "afternoon",
          "find": "Show me the afternoon.",
          "difficulty": 2
        },
        {
          "id": "time-evening",
          "en": "evening",
          "display": "Evening",
          "vi": "buổi tối",
          "emoji": "🌆",
          "riddle": "Which part of the day is when the sun sets and you eat dinner?",
          "riddleVi": "Buổi nào trong ngày khi mặt trời lặn và con ăn bữa tối?",
          "examples": [
            {
              "en": "Good evening!",
              "vi": "Chào buổi tối!"
            },
            {
              "en": "We eat dinner in the evening.",
              "vi": "Cả nhà ăn tối vào buổi tối."
            }
          ],
          "phonics": {
            "initial": "e",
            "chunks": null
          },
          "say": "evening",
          "find": "Show me the evening.",
          "difficulty": 2
        },
        {
          "id": "time-night",
          "en": "night",
          "display": "Night",
          "vi": "ban đêm",
          "emoji": "🌃",
          "riddle": "Which dark time of day is when the moon shines and you sleep?",
          "riddleVi": "Khoảng thời gian tối nào trong ngày khi mặt trăng tỏa sáng và con đi ngủ?",
          "examples": [
            {
              "en": "Good night!",
              "vi": "Chúc ngủ ngon!"
            },
            {
              "en": "I sleep at night.",
              "vi": "Con ngủ vào ban đêm."
            }
          ],
          "phonics": {
            "initial": "n",
            "chunks": null
          },
          "say": "night",
          "find": "Show me the night.",
          "difficulty": 1
        },
        {
          "id": "time-today",
          "en": "today",
          "display": "Today",
          "vi": "hôm nay",
          "emoji": "📅",
          "riddle": "What do you call this very day right now?",
          "riddleVi": "Con gọi chính ngày đang diễn ra ngay lúc này là gì?",
          "examples": [
            {
              "en": "Today is Monday.",
              "vi": "Hôm nay thứ Hai."
            },
            {
              "en": "I am happy today.",
              "vi": "Hôm nay con vui."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "today",
          "find": "Show me: today.",
          "difficulty": 2
        },
        {
          "id": "time-tomorrow",
          "en": "tomorrow",
          "display": "Tomorrow",
          "vi": "ngày mai",
          "emoji": "⏭️",
          "riddle": "What do you call the day that comes after this one?",
          "riddleVi": "Con gọi ngày tiếp theo sau ngày hôm nay là gì?",
          "examples": [
            {
              "en": "See you tomorrow!",
              "vi": "Hẹn gặp con ngày mai!"
            },
            {
              "en": "Tomorrow I go to school.",
              "vi": "Ngày mai con đi học."
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "tomorrow",
          "find": "Show me: tomorrow.",
          "difficulty": 2
        },
        {
          "id": "time-yesterday",
          "en": "yesterday",
          "display": "Yesterday",
          "vi": "hôm qua",
          "emoji": "⏪",
          "riddle": "What do you call the day that just passed before this one?",
          "riddleVi": "Con gọi ngày vừa mới trôi qua trước ngày hôm nay là gì?",
          "examples": [
            {
              "en": "Yesterday was Sunday.",
              "vi": "Hôm qua là chủ nhật."
            },
            {
              "en": "I played yesterday.",
              "vi": "Hôm qua con đã chơi."
            }
          ],
          "phonics": {
            "initial": "y",
            "chunks": null
          },
          "say": "yesterday",
          "find": "Show me: yesterday.",
          "difficulty": 3
        },
        {
          "id": "time-week",
          "en": "week",
          "display": "Week",
          "vi": "một tuần",
          "emoji": "🗓️",
          "riddle": "What period of time has seven days in a row?",
          "riddleVi": "Khoảng thời gian nào gồm bảy ngày liên tiếp?",
          "examples": [
            {
              "en": "A week has seven days.",
              "vi": "Một tuần có bảy ngày."
            },
            {
              "en": "See you next week!",
              "vi": "Hẹn gặp con tuần tới!"
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "week",
          "find": "Show me one week.",
          "difficulty": 3
        },
        {
          "id": "time-year",
          "en": "year",
          "display": "Year",
          "vi": "một năm",
          "emoji": "📅🎆",
          "riddle": "What long time has twelve months?",
          "riddleVi": "Khoảng thời gian dài nào có mười hai tháng?",
          "examples": [
            {
              "en": "Happy New Year!",
              "vi": "Chúc mừng năm mới!"
            },
            {
              "en": "A year has twelve months.",
              "vi": "Một năm có mười hai tháng."
            }
          ],
          "phonics": {
            "initial": "y",
            "chunks": null
          },
          "say": "year",
          "find": "Show me one year.",
          "difficulty": 3
        },
        {
          "id": "time-hour",
          "en": "hour",
          "display": "Hour",
          "vi": "một giờ",
          "emoji": "⏳",
          "riddle": "What time is sixty minutes?",
          "riddleVi": "Khoảng thời gian nào bằng sáu mươi phút?",
          "examples": [
            {
              "en": "We play for one hour.",
              "vi": "Chúng con chơi trong một giờ."
            },
            {
              "en": "One hour has sixty minutes.",
              "vi": "Một giờ có sáu mươi phút."
            }
          ],
          "phonics": {
            "initial": "h",
            "chunks": null
          },
          "say": "hour",
          "find": "Show me one hour.",
          "difficulty": 3
        },
        {
          "id": "time-minute",
          "en": "minute",
          "display": "Minute",
          "vi": "một phút",
          "emoji": "⏲️",
          "riddle": "What short time is sixty seconds?",
          "riddleVi": "Khoảng thời gian ngắn nào bằng sáu mươi giây?",
          "examples": [
            {
              "en": "Wait a minute, please.",
              "vi": "Đợi con một phút nhé."
            },
            {
              "en": "Five minutes, please!",
              "vi": "Năm phút nữa thôi!"
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "minute",
          "find": "Show me one minute.",
          "difficulty": 3
        },
        {
          "id": "time-monday",
          "en": "monday",
          "display": "Monday",
          "vi": "thứ hai",
          "emoji": "📅1️⃣",
          "riddle": "Which school day comes after Sunday?",
          "riddleVi": "Ngày đi học nào đến ngay sau chủ nhật?",
          "examples": [
            {
              "en": "I go to school on Monday.",
              "vi": "Thứ hai bé gấu đi học."
            },
            {
              "en": "Monday is a school day.",
              "vi": "Thứ hai là ngày đi học."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "monday",
          "find": "Show me: Monday.",
          "difficulty": 3
        },
        {
          "id": "time-sunday",
          "en": "sunday",
          "display": "Sunday",
          "vi": "chủ nhật",
          "emoji": "📅😴",
          "riddle": "Which day do you rest and play with your family?",
          "riddleVi": "Ngày nào con được nghỉ và chơi cùng gia đình?",
          "examples": [
            {
              "en": "Sunday is a day off.",
              "vi": "Chủ nhật là ngày nghỉ."
            },
            {
              "en": "I play on Sunday.",
              "vi": "Chủ nhật con được chơi."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "sunday",
          "find": "Show me: Sunday.",
          "difficulty": 2
        },
        {
          "id": "time-early",
          "en": "early",
          "display": "Early",
          "vi": "sớm",
          "emoji": "🌄",
          "riddle": "What word means arriving before the scheduled time?",
          "riddleVi": "Từ nào có nghĩa là đến trước giờ đã hẹn?",
          "examples": [
            {
              "en": "I wake up early.",
              "vi": "Con thức dậy sớm."
            },
            {
              "en": "We are early today.",
              "vi": "Hôm nay cả nhà đến sớm."
            }
          ],
          "phonics": {
            "initial": "e",
            "chunks": null
          },
          "say": "early",
          "find": "Who is early?",
          "difficulty": 3
        },
        {
          "id": "time-late",
          "en": "late",
          "display": "Late",
          "vi": "muộn",
          "emoji": "⏰😱",
          "riddle": "What word means arriving after the time you were supposed to?",
          "riddleVi": "Từ nào có nghĩa là đến sau giờ quy định?",
          "examples": [
            {
              "en": "Don't be late!",
              "vi": "Đừng đến muộn nhé!"
            },
            {
              "en": "It is late now.",
              "vi": "Bây giờ đã muộn rồi."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": null
          },
          "say": "late",
          "find": "Who is late?",
          "difficulty": 3
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: What time is it? (Mấy giờ rồi?)",
          "level": 2,
          "examples": [
            {
              "en": "What time is it, Mom?",
              "vi": "Mẹ ơi mấy giờ rồi?",
              "emoji": "⏰"
            },
            {
              "en": "It is eight o'clock.",
              "vi": "Bây giờ là tám giờ.",
              "emoji": "🕗"
            }
          ]
        },
        {
          "title": "Mẫu 2: Today is ... (Hôm nay là ...)",
          "level": 1,
          "examples": [
            {
              "en": "Today is my birthday.",
              "vi": "Hôm nay sinh nhật con.",
              "emoji": "🎂"
            },
            {
              "en": "Today is a sunny day.",
              "vi": "Hôm nay là ngày nắng.",
              "emoji": "☀️"
            }
          ]
        },
        {
          "title": "Mẫu 3: I ... in the morning. (Con ... vào buổi sáng.)",
          "level": 1,
          "examples": [
            {
              "en": "I wash my face in the morning.",
              "vi": "Con rửa mặt buổi sáng.",
              "emoji": "🧼"
            },
            {
              "en": "I eat breakfast.",
              "vi": "Con ăn sáng.",
              "emoji": "🍞"
            }
          ]
        },
        {
          "title": "Mẫu 4: See you ... (Hẹn gặp lại ...)",
          "level": 2,
          "examples": [
            {
              "en": "See you tomorrow!",
              "vi": "Hẹn gặp lại ngày mai!",
              "emoji": "⏭️"
            },
            {
              "en": "See you later!",
              "vi": "Hẹn gặp lại sau nhé!",
              "emoji": "👋"
            }
          ]
        },
        {
          "title": "Mẫu 5: It is time to ... (Đến lúc ... rồi)",
          "level": 2,
          "examples": [
            {
              "en": "It is time to go to school.",
              "vi": "Đến lúc đi học rồi.",
              "emoji": "🏫"
            },
            {
              "en": "It is time to sleep.",
              "vi": "Đến lúc đi ngủ rồi.",
              "emoji": "🛌"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "In the morning, I wake up early. Today is Monday, so I go to school. I look at the clock. It is eight o'clock now.",
          "vi": "Vào buổi sáng, con thức dậy sớm. Hôm nay thứ Hai, nên con đi học. Con nhìn đồng hồ. Bây giờ tám giờ rồi.",
          "level": 2
        },
        {
          "en": "I play with my friends in the afternoon. In the evening, I eat dinner. At night, I say 'Good night' and sleep.",
          "vi": "Con chơi với các bạn buổi chiều. Buổi tối, con ăn tối. Ban đêm, con nói 'Chúc ngủ ngon' và đi ngủ.",
          "level": 2
        },
        {
          "en": "Yesterday was Sunday. I played all day. Tomorrow is a new day. I will see my teacher. Time flies fast!",
          "vi": "Hôm qua là chủ nhật. Con đã chơi cả ngày. Ngày mai là một ngày mới. Con sẽ gặp cô giáo. Thời gian trôi nhanh quá!",
          "level": 2
        }
      ]
    },
    {
      "id": "party",
      "title": "Lễ hội",
      "icon": "🎉",
      "olderOnly": false,
      "words": [
        {
          "id": "party-party",
          "en": "party",
          "display": "Party",
          "vi": "bữa tiệc",
          "emoji": "🎉",
          "riddle": "What fun event has music, cake, and friends celebrating?",
          "riddleVi": "Sự kiện vui nhộn nào có âm nhạc, bánh ngọt và bạn bè cùng ăn mừng?",
          "examples": [
            {
              "en": "We go to a party.",
              "vi": "Chúng con đi dự tiệc."
            },
            {
              "en": "This is a big party.",
              "vi": "Đây là một bữa tiệc lớn."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "party",
          "find": "Find the party.",
          "difficulty": 1
        },
        {
          "id": "party-gift",
          "en": "gift",
          "display": "Gift",
          "vi": "món quà",
          "emoji": "🎁",
          "riddle": "What wrapped item do you give someone on a special day?",
          "riddleVi": "Món đồ được gói đẹp nào con tặng ai đó vào ngày đặc biệt?",
          "examples": [
            {
              "en": "This is a nice gift.",
              "vi": "Đây là một món quà đẹp."
            },
            {
              "en": "I give Mom a gift.",
              "vi": "Con tặng mẹ một món quà."
            }
          ],
          "phonics": {
            "initial": "g",
            "chunks": [
              "g",
              "i",
              "f",
              "t"
            ]
          },
          "say": "gift",
          "find": "Find the gift.",
          "difficulty": 1
        },
        {
          "id": "party-candle",
          "en": "candle",
          "display": "Candle",
          "vi": "cây nến",
          "emoji": "🕯️",
          "riddle": "What stick of wax with a flame do you blow out on a cake?",
          "riddleVi": "Cây sáp có ngọn lửa nào con thổi tắt trên chiếc bánh kem?",
          "examples": [
            {
              "en": "Blow out the candles!",
              "vi": "Thổi nến nào!"
            },
            {
              "en": "The cake has ten candles.",
              "vi": "Bánh có mười cây nến."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "candle",
          "find": "Find the candle.",
          "difficulty": 2
        },
        {
          "id": "party-magic",
          "en": "magic",
          "display": "Magic",
          "vi": "ảo thuật",
          "emoji": "🪄",
          "riddle": "What amazing show makes a rabbit come out of a hat?",
          "riddleVi": "Màn biểu diễn kỳ diệu nào làm chú thỏ chui ra từ chiếc mũ?",
          "examples": [
            {
              "en": "We watch a magic show.",
              "vi": "Chúng con xem ảo thuật."
            },
            {
              "en": "It is magic!",
              "vi": "Thật là phép màu!"
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "magic",
          "find": "Find magic.",
          "difficulty": 2
        },
        {
          "id": "party-surprise",
          "en": "surprise",
          "display": "Surprise",
          "vi": "điều bất ngờ",
          "emoji": "🎁😲",
          "riddle": "What secret gift makes you say wow?",
          "riddleVi": "Món quà bí mật nào làm con thốt lên ồ?",
          "examples": [
            {
              "en": "I have a surprise for you!",
              "vi": "Có điều bất ngờ cho con đây!"
            },
            {
              "en": "What a big surprise!",
              "vi": "Bất ngờ quá đi!"
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": null
          },
          "say": "surprise",
          "find": "Find the surprise.",
          "difficulty": 3
        },
        {
          "id": "party-smile",
          "en": "smile",
          "display": "Smile",
          "vi": "mỉm cười",
          "emoji": "😊",
          "riddle": "What happy curve do you make with your lips without a sound?",
          "riddleVi": "Nét cong hạnh phúc nào con tạo bằng đôi môi mà không phát ra tiếng?",
          "examples": [
            {
              "en": "Keep smiling!",
              "vi": "Hãy luôn mỉm cười nhé!"
            },
            {
              "en": "You have a sweet smile.",
              "vi": "Con có nụ cười thật ngọt."
            }
          ],
          "phonics": {
            "initial": "s",
            "chunks": [
              "s",
              "m",
              "i",
              "l",
              "e"
            ]
          },
          "say": "smile",
          "find": "Show me: smile!",
          "difficulty": 1
        },
        {
          "id": "party-laugh",
          "en": "laugh",
          "display": "Laugh",
          "vi": "cười vang",
          "emoji": "😂",
          "riddle": "What joyful sound do you make when you hear a great joke?",
          "riddleVi": "Âm thanh vui sướng nào con phát ra khi nghe một câu chuyện cực hài?",
          "examples": [
            {
              "en": "You make me laugh!",
              "vi": "Con làm bố mẹ cười quá!"
            },
            {
              "en": "We laugh together.",
              "vi": "Cả nhà cùng cười vang."
            }
          ],
          "phonics": {
            "initial": "l",
            "chunks": null
          },
          "say": "laugh",
          "find": "Show me: laugh!",
          "difficulty": 1
        },
        {
          "id": "party-cheer",
          "en": "cheer",
          "display": "Cheer",
          "vi": "reo hò",
          "emoji": "🙌",
          "riddle": "What loud shout of joy do people make for their favorite team?",
          "riddleVi": "Tiếng hò reo vang dội nào mọi người cổ vũ cho đội yêu thích?",
          "examples": [
            {
              "en": "Cheer for me!",
              "vi": "Cổ vũ cho con nào!"
            },
            {
              "en": "Everyone cheers.",
              "vi": "Mọi người reo hò."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "cheer",
          "find": "Show me: cheer!",
          "difficulty": 3
        },
        {
          "id": "party-winner",
          "en": "winner",
          "display": "Winner",
          "vi": "người thắng cuộc",
          "emoji": "🥇😄",
          "riddle": "Who is the person that comes in first place in a contest?",
          "riddleVi": "Ai là người về đích ở vị trí đầu tiên trong một cuộc thi?",
          "examples": [
            {
              "en": "You are the winner!",
              "vi": "Con là người thắng cuộc!"
            },
            {
              "en": "The winner gets a medal.",
              "vi": "Người thắng được một huy chương."
            }
          ],
          "phonics": {
            "initial": "w",
            "chunks": null
          },
          "say": "winner",
          "find": "Find the winner.",
          "difficulty": 2
        },
        {
          "id": "party-trophy",
          "en": "trophy",
          "display": "Trophy",
          "vi": "chiếc cúp",
          "emoji": "🏆",
          "riddle": "What shiny gold cup do champions lift up high?",
          "riddleVi": "Chiếc cúp vàng sáng loáng nào các nhà vô địch giơ cao?",
          "examples": [
            {
              "en": "This is a gold trophy.",
              "vi": "Đây là một chiếc cúp vàng."
            },
            {
              "en": "Hold the trophy up high!",
              "vi": "Giơ chiếc cúp lên cao nào!"
            }
          ],
          "phonics": {
            "initial": "t",
            "chunks": null
          },
          "say": "trophy",
          "find": "Find the trophy.",
          "difficulty": 2
        },
        {
          "id": "party-medal",
          "en": "medal",
          "display": "Medal",
          "vi": "huy chương",
          "emoji": "🏅",
          "riddle": "What round metal award hangs on a ribbon around your neck?",
          "riddleVi": "Phần thưởng kim loại hình tròn nào đeo bằng dây ruy băng quanh cổ con?",
          "examples": [
            {
              "en": "I have a silver medal.",
              "vi": "Con có một huy chương bạc."
            },
            {
              "en": "I wear my medal.",
              "vi": "Con đeo huy chương của con."
            }
          ],
          "phonics": {
            "initial": "m",
            "chunks": null
          },
          "say": "medal",
          "find": "Find the medal.",
          "difficulty": 2
        },
        {
          "id": "party-fireworks",
          "en": "fireworks",
          "display": "Fireworks",
          "vi": "pháo hoa",
          "emoji": "🎆",
          "riddle": "What colorful lights explode in the night sky on New Year's Eve?",
          "riddleVi": "Những chùm ánh sáng rực rỡ nào nổ tung trên bầu trời đêm Giao thừa?",
          "examples": [
            {
              "en": "Look at the fireworks!",
              "vi": "Nhìn pháo hoa kìa!"
            },
            {
              "en": "The fireworks are beautiful.",
              "vi": "Pháo hoa thật đẹp."
            }
          ],
          "phonics": {
            "initial": "f",
            "chunks": null
          },
          "say": "fireworks",
          "find": "Find the fireworks.",
          "difficulty": 2
        },
        {
          "id": "party-celebration",
          "en": "celebration",
          "display": "Celebration",
          "vi": "buổi ăn mừng",
          "emoji": "🎊",
          "riddle": "What happy party do we have for a special day?",
          "riddleVi": "Chúng ta tổ chức buổi vui nào cho một ngày đặc biệt?",
          "examples": [
            {
              "en": "This is a big celebration.",
              "vi": "Đây là một buổi ăn mừng lớn."
            },
            {
              "en": "It is time for a celebration!",
              "vi": "Đến lúc ăn mừng rồi!"
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "celebration",
          "find": "Find the celebration.",
          "difficulty": 3
        },
        {
          "id": "party-invitation",
          "en": "invitation",
          "display": "Invitation",
          "vi": "thiệp mời",
          "emoji": "✉️",
          "riddle": "What card do you send to ask friends to come to your party?",
          "riddleVi": "Tấm thiệp nào con gửi đi để mời bạn bè đến dự tiệc?",
          "examples": [
            {
              "en": "This is a party invitation.",
              "vi": "Đây là thiệp mời dự tiệc."
            },
            {
              "en": "Thank you for the invitation!",
              "vi": "Cảm ơn vì đã mời con!"
            }
          ],
          "phonics": {
            "initial": "i",
            "chunks": null
          },
          "say": "invitation",
          "find": "Find the invitation.",
          "difficulty": 3
        },
        {
          "id": "party-costume",
          "en": "costume",
          "display": "Costume",
          "vi": "đồ hóa trang",
          "emoji": "🎭",
          "riddle": "What special outfit do you wear to dress up as a hero?",
          "riddleVi": "Bộ trang phục đặc biệt nào con mặc để hóa trang thành siêu anh hùng?",
          "examples": [
            {
              "en": "I wear a hero costume.",
              "vi": "Con mặc đồ hóa trang siêu anh hùng."
            },
            {
              "en": "This costume is cool.",
              "vi": "Bộ đồ hóa trang này rất ngầu."
            }
          ],
          "phonics": {
            "initial": "c",
            "chunks": null
          },
          "say": "costume",
          "find": "Find the costume.",
          "difficulty": 3
        },
        {
          "id": "party-parade",
          "en": "parade",
          "display": "Parade",
          "vi": "đoàn diễu hành",
          "emoji": "🥁🎉",
          "riddle": "What festive march with drums and floats goes down the street?",
          "riddleVi": "Đoàn người rộn ràng cùng trống và xe hoa diễu qua phố gọi là gì?",
          "examples": [
            {
              "en": "The parade is long.",
              "vi": "Đoàn diễu hành thật dài."
            },
            {
              "en": "We watch the parade.",
              "vi": "Chúng con xem diễu hành."
            }
          ],
          "phonics": {
            "initial": "p",
            "chunks": null
          },
          "say": "parade",
          "find": "Find the parade.",
          "difficulty": 3
        },
        {
          "id": "party-birthday",
          "en": "birthday",
          "display": "Birthday",
          "vi": "sinh nhật",
          "emoji": "🎂",
          "riddle": "Which special day has a cake with candles, just for you?",
          "riddleVi": "Ngày đặc biệt nào có bánh cắm nến, dành riêng cho con?",
          "examples": [
            {
              "en": "Happy birthday!",
              "vi": "Chúc mừng sinh nhật!"
            },
            {
              "en": "Today is my birthday.",
              "vi": "Hôm nay là sinh nhật của con."
            }
          ],
          "phonics": {
            "initial": "b",
            "chunks": null
          },
          "say": "birthday",
          "find": "Find the birthday!",
          "difficulty": 1
        }
      ],
      "patterns": [
        {
          "title": "Mẫu 1: Happy ...! (Chúc mừng ...!)",
          "level": 1,
          "examples": [
            {
              "en": "Happy Birthday!",
              "vi": "Chúc mừng sinh nhật!",
              "emoji": "🎂"
            },
            {
              "en": "Happy New Year!",
              "vi": "Chúc mừng năm mới!",
              "emoji": "🎆"
            }
          ]
        },
        {
          "title": "Mẫu 2: I have a ... (Con có một ...)",
          "level": 1,
          "examples": [
            {
              "en": "I have a surprise for you.",
              "vi": "Có bất ngờ cho con đây.",
              "emoji": "🎁"
            },
            {
              "en": "I have a gold trophy.",
              "vi": "Con có chiếc cúp vàng.",
              "emoji": "🏆"
            }
          ]
        },
        {
          "title": "Mẫu 3: Let's celebrate! (Hãy cùng ăn mừng nào!)",
          "level": 2,
          "examples": [
            {
              "en": "Let's celebrate together!",
              "vi": "Cùng nhau ăn mừng nào!",
              "emoji": "🎊"
            },
            {
              "en": "We finished, let's celebrate!",
              "vi": "Xong rồi, ăn mừng thôi!",
              "emoji": "🙌"
            }
          ]
        },
        {
          "title": "Mẫu 4: You are the winner! (Con là người thắng cuộc!)",
          "level": 1,
          "examples": [
            {
              "en": "You are the winner today!",
              "vi": "Hôm nay con thắng rồi!",
              "emoji": "🥇"
            },
            {
              "en": "He is the winner.",
              "vi": "Anh ấy là người thắng.",
              "emoji": "🏅"
            }
          ]
        },
        {
          "title": "Mẫu 5: This is for you. (Cái này dành cho con.)",
          "level": 1,
          "examples": [
            {
              "en": "This gift is for you.",
              "vi": "Món quà này tặng con.",
              "emoji": "🎁"
            },
            {
              "en": "This medal is for you.",
              "vi": "Một huy chương cho con.",
              "emoji": "🎖️"
            }
          ]
        }
      ],
      "stories": [
        {
          "en": "Today is a big party! Siro and Bul blow out the candles together. Milo and Cola wear party hats. Everyone laughs and cheers!",
          "vi": "Hôm nay là bữa tiệc lớn! Siro và Bul cùng thổi nến. Gấu Milo và gấu Cola đội mũ tiệc. Mọi người cười vang và reo hò!",
          "level": 1
        },
        {
          "en": "I won the game! I am the winner. I have a gold trophy and a shiny medal. My parents smile and give me a hug. What a happy day!",
          "vi": "Con đã thắng trò chơi! Con là người chiến thắng. Con có cúp vàng và huy chương sáng loáng. Bố mẹ mỉm cười và ôm con. Một ngày thật vui!",
          "level": 2
        },
        {
          "en": "We watch the parade on the street. I see a magic show and fireworks in the sky. We learned so many words! You are so smart!",
          "vi": "Chúng con xem diễu hành trên phố. Con thấy ảo thuật và pháo hoa trên trời. Chúng ta đã học thật nhiều từ! Con thật thông minh!",
          "level": 2
        }
      ]
    }
  ]
};
  if (typeof module !== "undefined") module.exports = DATA;
  root.KIDS_DATA = DATA;
})(typeof window !== "undefined" ? window : globalThis);
