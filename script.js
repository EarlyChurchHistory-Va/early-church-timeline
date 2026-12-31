
const events = [
    {
        date: "c. AD 33",
        title: "The Great Commission",
        description:
            "Following his Resurrection, Jesus commissions his Apostles to make disciples of all nations, baptizing them and teaching them to observe everything he commanded.",
        source:
            "Matthew 28:16–20; Acts 1:1–8",
        significance:
            "The mission of the Church is entrusted directly to the Apostles by Christ. This provides the starting point for the Church's apostolic identity.",
        categories: [
            "Apostolic succession",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "Gospel of Matthew, 28:16–20 (USCCB)",
                url: "https://bible.usccb.org/bible/matthew/28"
            }
        ]
    }, 
    {
        date: "c. AD 49",
        title: "Council of Jerusalem",
        description:
            "The Apostles and elders gather in Jerusalem to address whether Gentile converts must observe the Mosaic law, particularly circumcision. The council issues a decision communicated to Christian communities.",
        source:
            "Acts 15:1–29",
        significance:
            "An early example of the Apostles exercising authority together to resolve a doctrinal and disciplinary dispute affecting the wider Church.",
        categories: [
            "Church authority",
            "Doctrine and councils"
        ],
        sourceLinks: [
            {
                title: "Acts of the Apostles, Chapter 15 (USCCB)",
                url: "https://bible.usccb.org/bible/acts/15"
            },
            {
                title: "Paul's Account of the Jerusalem Meeting, Galatians 2 (USCCB)",
                url: "https://bible.usccb.org/bible/galatians/2"
            },
            {
                title: "Pope Benedict XVI: The Council of Jerusalem",
                url: "https://www.vatican.va/content/benedict-xvi/en/audiences/2008/documents/hf_ben-xvi_aud_20081001.html"
            }
        ]
    },
    {
        date: "c. AD 53–55",
        title: "St. Paul Writes First Corinthians",
        description:
            "Paul writes to the Christian community in Corinth. In chapters 10 and 11, he discusses the Eucharist, the unity of the Church, and the seriousness of receiving the Lord's Supper.",
        source:
            "1 Corinthians 10:16–17; 11:23–29",
        significance:
            "One of the earliest surviving written accounts of the Eucharistic tradition. Paul explicitly describes the bread and cup in relation to the Body and Blood of Christ.",
        categories: [
            "The Eucharist",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "First Letter to the Corinthians (USCCB)",
                url: "https://bible.usccb.org/bible/1corinthians/0"
            }
        ]
    }, 
    {
        date: "AD 64–68 (traditional range)",
        title: "Martyrdom of St. Peter and St. Paul",
        description:
            "According to early Christian tradition, St. Peter and St. Paul suffered martyrdom in Rome during the persecution under Emperor Nero. The traditional chronology commonly places their deaths around AD 67, although historical estimates range from AD 64 to 68. Their martyrdoms should not be assumed to have occurred on the same day.",
        source:
            "First Clement, chapters 5–6; Tertullian, Scorpiace 15; Eusebius, Ecclesiastical History, Book II.",
        significance:
            "The deaths of Peter and Paul establish an important historical connection between the Apostles, the Church of Rome, and the generations of Christians who continued their apostolic mission.",
        categories: [
            "Apostolic succession",
            "Roman primacy",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "First Letter of Clement, Chapter 5",
                url: "https://www.newadvent.org/fathers/1010.htm"
            },
            {
                title: "Eusebius, Ecclesiastical History, Book II, Chapter 25",
                url: "https://www.newadvent.org/fathers/250102.htm"
            }
        ]
    },
    {
        date: "c. AD 70–100",
        title: "The Didache",
        description:
            "An early Christian instructional text addressing Christian morality, baptism, fasting, prayer, the Eucharist, and the appointment of bishops and deacons.",
        source:
            "The Didache, especially chapters 7–10 and 14–15.",
        significance:
            "Provides an early witness to Christian worship, sacramental practice, and Church leadership. Its precise date is debated; some scholars place it into the early second century. Chapters 7-10 cover topics related to baptism, fasting, prayer, and the Eucharist. Chapters 14-15 discuss Christian workship and leadership.",
        categories: [
            "The Eucharist",
            "Episcopacy",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "The Didache: The Teaching of the Twelve Apostles",
                url: "https://www.newadvent.org/fathers/0714.htm"
            }
        ]
    }, 
    {
        date: "c. AD 96",
        title: "First Letter of Clement",
        description:
            "The Church of Rome writes to the Christian community in Corinth to address a dispute involving the removal of presbyters. The letter appeals to the order established by the Apostles.",
        source:
            "First Clement, especially chapters 42–44.",
        significance:
            "An important early document concerning apostolic ministry, Church leadership, and succession. It also provides evidence of the Church of Rome intervening in a dispute in another Christian community.",
        categories: [
            "Apostolic succession",
            "Roman primacy",
            "Episcopacy"
        ],
        sourceLinks: [
            {
                title: "First Letter of Clement to the Corinthians",
                url: "https://www.newadvent.org/fathers/1010.htm"
            },
            {
                title: "Vatican: The First Epistle of Clement and Early Church Ministry",
                url: "https://www.vatican.va/roman_curia/congregations/cfaith/cti_documents/rc_con_cfaith_pro_05072004_diaconate_en.html"
            }
        ]
    },    
     {
        date: "AD 98–117 (traditional range)",
        title: "Death of St. John the Apostle",
        description:
            "According to early Christian tradition, St. John the Apostle lived into the reign of Emperor Trajan (AD 98–117) and died at Ephesus. The precise year of his death is unknown. This traditional dating places his death near the end of the apostolic generation.",
        source:
            "St. Irenaeus, Against Heresies, Book II, 22.5; Eusebius, Ecclesiastical History, Book III, 23.",
        significance:
            "John is traditionally regarded as the last surviving Apostle. His long life provides an important historical link between the original Apostles and the early Church Fathers.",
        categories: [
            "Apostolic succession",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "St. Irenaeus, Against Heresies, Book II, Chapter 22",
                url: "https://www.newadvent.org/fathers/0103222.htm"
            },
            {
                title: "Eusebius, Ecclesiastical History, Book III, Chapter 23",
                url: "https://www.newadvent.org/fathers/250103.htm"
            }
        ]
    },
    {
        date: "c. AD 107–115",
        title: "Letters of St. Ignatius of Antioch",
        description:
            "While being escorted to Rome for execution, Ignatius, bishop of Antioch, writes letters to several Christian communities. He emphasizes unity with the bishop, the authority of Church leadership, and the Eucharist. In his Letter to the Smyrnaeans, he uses the expression Catholic Church.",
        source:
            "Ignatius, Letter to the Smyrnaeans, chapter 8; Letter to the Ephesians, chapter 20; Letter to the Romans, chapter 7.",
        significance:
            "Provides some of the earliest surviving explicit evidence for the name Catholic Church, a structured episcopal ministry, and the relationship between the bishop and the Eucharist.",
        categories: [
            "Catholic identity",
            "Episcopacy",
            "The Eucharist",
            "Apostolic succession"
        ],
        sourceLinks: [
            {
                title: "Ignatius, Letter to the Smyrnaeans, Chapter 8",
                 url: "https://www.newadvent.org/fathers/0109.htm"
            },
            {
                title: "Ignatius, Letter to the Magnesians",
                url: "https://www.newadvent.org/fathers/0105.htm"
            },
            {
                title: "Catholic Encyclopedia: St. Ignatius of Antioch",
                url: "https://www.newadvent.org/cathen/07644a.htm"
            }
        ]
    },
    {
        date: "c. AD 150–155",
        title: "First Apology of St. Justin Martyr",
        description:
            "Justin Martyr writes to the Roman emperor explaining Christian beliefs and practices. He describes baptism, Sunday worship, readings from Scripture, prayers, the Eucharistic celebration, and the distribution of the Eucharist by deacons.",
        source:
            "Justin Martyr, First Apology, chapters 61 and 65–67.",
        significance:
            "Provides a detailed second-century description of Christian worship. Justin explicitly states that the Eucharistic food is not received as ordinary bread and drink, but as the flesh and blood of Jesus Christ.",
        categories: [
            "The Eucharist",
            "Catholic identity",
            "Church authority"
        ],
        sourceLinks: [
            {
                title: "Justin Martyr, First Apology, Chapters 65–67",
                url: "https://www.newadvent.org/fathers/0126.htm"
            }
        ]
    },
    {
        date: "c. AD 155–167 (dating disputed)",
        title: "Martyrdom of St. Polycarp",
        description:
            "Polycarp, bishop of Smyrna and traditionally associated with the Apostolic generation through his relationship with St. John, is executed for refusing to renounce Christ. The Martyrdom of Polycarp records the account of his death. Proposed dates include AD 155, 156, and 167.",
        source:
            "The Martyrdom of Polycarp, especially chapters 8–19 and 21.",
        significance:
            "An early surviving account of Christian martyrdom that documents episcopal leadership, Christian worship, and the community's remembrance of those who died for the faith.",
        categories: [
            "Episcopacy",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "The Martyrdom of Polycarp (Primary Text)",
                url: "https://www.newadvent.org/fathers/0102.htm"
            },
        ]
    },
    {
        date: "c. AD 180",
        title: "Against Heresies by St. Irenaeus",
        description:
            "Irenaeus, bishop of Lyons, writes Against Heresies to refute competing teachings and defend the apostolic faith. He identifies the succession of bishops as a public witness to apostolic tradition and discusses the Church founded at Rome by Saints Peter and Paul.",
        source:
            "Irenaeus, Against Heresies, Book III, chapters 3–4.",
        significance:
            "One of the most important early surviving discussions of apostolic succession, the authority associated with the Church of Rome, and the preservation of apostolic doctrine in the Catholic Church. He directly argues that Apostolic teaching can be traced through the Apostolic Succession of Bishops, and lists all the bishops of Rome going back to Linus. This is also the first place the Gospels are identified as Gosepl.",
        categories: [
            "Apostolic succession",
            "Roman primacy",
            "Catholic identity",
            "Doctrine and councils"
        ],
        sourceLinks: [
            {
                title: "Irenaeus, Against Heresies, Book III, Chapter 3",
                url: "https://www.newadvent.org/fathers/0103303.htm"
            },
            {
                title: "Irenaeus, Against Heresies, Book III (Full Book)",
                url: "https://www.newadvent.org/fathers/0103.htm"
            }
        ]
    },
    {
        date: "AD 203",
        title: "Martyrdom of St. Perpetua and St. Felicity",
        description:
            "Perpetua, Felicity, and several other Christians are executed in Carthage during the reign of Emperor Septimius Severus. The surviving account includes portions of Perpetua's own prison narrative, describing her imprisonment, visions, and refusal to renounce Christianity.",
        source:
            "The Passion of Perpetua and Felicity, especially chapters 3–10 and 14–21.",
        significance:
            "One of the earliest surviving Christian martyrdom accounts. It provides unusually direct evidence of the faith, worship, and experiences of an early Christian community, including the testimony of a Christian woman.",
        categories: [
            "Martyrdom",
            "Early Christian worship",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "The Passion of Perpetua and Felicity (Primary Text)",
                url: "https://www.earlychristianwritings.com/text/perpetua.html"
            },
            {
                title: "Fordham University: The Passion of Perpetua and Felicity",
                url: "https://sourcebooks.fordham.edu/source/perpetua.asp"
            }
        ]
    },
    {
        date: "c. AD 215–235 (traditional dating; disputed)",
        title: "The Apostolic Tradition",
        description:
            "An early Christian church-order document containing instructions concerning the ordination of bishops, priests, and deacons, baptism, and Christian worship. It also preserves an ancient form of Eucharistic prayer. The work has traditionally been attributed to Hippolytus of Rome, although that attribution and its precise date are disputed.",
        source:
            "The Apostolic Tradition, especially chapters 2–4, 21, and 4.",
        significance:
            "Provides important evidence concerning the development of ordained ministry, sacramental practice, and the celebration of the Eucharist in early Christian communities.",
        categories: [
            "Episcopacy",
            "Apostolic succession",
            "The Eucharist",
            "Church authority"
        ],
        sourceLinks: [
            {
                title: "The Apostolic Tradition — Claremont Coptic Encyclopedia",
                url: "https://ccdl.claremont.edu/digital/collection/cce/id/180/"
            },
            {
                title: "Cambridge: The Dating and Textual History of the Apostolic Tradition",
                url: "https://www.cambridge.org/core/books/knowledge-faith-and-early-christian-initiation/hiddenness-and-revelation/07D9DF92A3C3AA3CC32CE92F024002DE"
            }
        ]
    },
    {
        date: "c. AD 251",
        title: "St. Cyprian Writes On the Unity of the Catholic Church",
        description:
            "Following the persecution under Emperor Decius, disputes arise over how Christians who had renounced their faith under pressure should be received back into the Church. Cyprian, bishop of Carthage, writes On the Unity of the Catholic Church, discussing the unity of the Church, the authority of bishops, and the relationship between St. Peter and the unity of the Church.",
        source:
            "Cyprian of Carthage, On the Unity of the Catholic Church, especially chapters 4–6.",
        significance:
            "An important early treatment of Church unity and episcopal authority. One textual version of the work explicitly discusses Peter's primacy; the surviving manuscript traditions contain variations that scholars continue to examine.",
        categories: [
            "Catholic identity",
            "Apostolic succession",
            "Episcopacy",
            "Roman primacy"
        ],
        sourceLinks: [
            {
                title: "Cyprian, On the Unity of the Church (Primary Text)",
                url: "https://www.newadvent.org/fathers/050701.htm"
            },
            {
                title: "Cyprian, On the Lapsed",
                url: "https://www.newadvent.org/fathers/050703.htm"
            },
            {
                title: "Oxford Academic: Cyprian of Carthage",
                url: "https://academic.oup.com/book/27035/chapter/196312765"
            }
        ]
    },
    {
        date: "AD 303–311",
        title: "The Great Persecution under Diocletian",
        description:
            "Emperor Diocletian and his imperial colleagues initiate the most extensive persecution of Christians in the Roman Empire. Imperial orders require churches to be destroyed, Christian Scriptures to be surrendered, clergy to be arrested, and Christians to participate in public sacrifices. The persecution is particularly severe in the eastern provinces and gradually comes to an end under the changing imperial governments.",
        source:
            "Eusebius, Ecclesiastical History, Books VIII–IX; Lactantius, On the Deaths of the Persecutors, chapters 13–16 and 34–35.",
        significance:
            "The persecution provides evidence of the widespread organization of Christian communities, their bishops, clergy, churches, and sacred books. It also produces controversies over Christians who surrendered Scriptures or sacrificed during the persecution.",
        categories: [
            "Persecution",
            "Episcopacy",
            "Catholic identity",
            "Church history"
        ],
        sourceLinks: [
            {
                title: "Eusebius, Ecclesiastical History, Book VIII",
                url: "https://www.newadvent.org/fathers/250108.htm"
            },
            {
                title: "Lactantius, On the Deaths of the Persecutors",
                url: "https://www.newadvent.org/fathers/0705.htm"
            },
            {
                title: "Fourth Century Christianity: Primary Sources on the Persecution",
                url: "https://www.fourthcentury.com/persecution-sources/"
            }
        ]
    },
    {
        date: "AD 313",
        title: "Constantine and The Edict of Milan",
        description:
            "Emperors Constantine and Licinius agree to a policy of religious toleration throughout the Roman Empire. Christians are granted freedom to practice their religion, and property previously confiscated from Christian communities is to be restored. Christianity is no longer subject to the empire-wide legal persecution that characterized earlier periods.",
        source:
            "Lactantius, On the Deaths of the Persecutors, chapter 48; Eusebius, Ecclesiastical History, Book X, chapter 5.",
        significance:
            "Marks a major turning point in the relationship between Christianity and the Roman Empire. The agreement establishes religious toleration; it does not yet make Christianity the official religion of the empire.",
        categories: [
            "Christianity and the Roman Empire",
            "Catholic identity",
            "Church history"
        ],
        sourceLinks: [
            {
                title: "Lactantius, On the Deaths of the Persecutors, Chapter 48",
                url: "https://www.newadvent.org/fathers/0705.htm"
            },
            {
                title: "Eusebius, Ecclesiastical History, Book X, Chapter 5",
                url: "https://www.newadvent.org/fathers/250110.htm"
            },
            {
                title: "Fourth Century Christianity: Edict of Milan (Latin and English)",
                url: "https://www.fourthcentury.com/edict-of-milan-a-d-313/"
            }
        ]
    },
    {
        date: "AD 325",
        title: "First Council of Nicaea",
        description:
            "Emperor Constantine summons bishops from across the Roman Empire to Nicaea to address the controversy surrounding Arius and his teaching about the relationship between the Father and the Son. The council rejects the Arian position and produces a creed declaring that the Son is begotten, not made, and is of one substance with the Father. The council also issues disciplinary canons and addresses the date of Easter.",
        source:
            "The Nicene Creed and Canons of the Council of Nicaea; Eusebius, Life of Constantine, Book III, chapters 6–23; Athanasius, On the Decrees of the Council of Nicaea.",
        significance:
            "The first ecumenical council establishes a major precedent for bishops gathering to define doctrine and address disputes affecting the universal Church. Its use of the term homoousios (consubstantial) becomes central to the Church's teaching about Christ's divinity.",
        categories: [
            "Doctrine and councils",
            "Church authority",
            "The Trinity",
            "Christology",
            "Catholic identity"
        ],        
        sourceLinks: [
            {
                title: "Nicene Creed and Council documents",
                url: "https://www.newadvent.org/fathers/3801.htm"
            }
        ]
    },
    {
        date: "AD 380",
        title: "Edict of Thessalonica",
        description:
            "Emperor Theodosius I, together with Gratian and Valentinian II, issues an imperial decree requiring adherence to the Christian faith associated with the bishops of Rome and Alexandria. The decree identifies this faith as Catholic Christianity and condemns competing religious positions as heretical. It establishes imperial support for Nicene Christianity.",
        source:
            "Theodosian Code, 16.1.2, Cunctos populos.",
        significance:
            "A major turning point in the relationship between the Church and the Roman state. The decree gives imperial legal support to Nicene Christianity and explicitly uses the name Catholic for the recognized Christian faith.",
        categories: [
            "Catholic identity",
            "Doctrine and councils",
            "Christianity and the Roman Empire",
            "Church authority"
        ],
        sourceLinks: [
            {
                title: "Edict of Thessalonica, Codex Theodosianus 16.1.2",
                url: "https://droitromain.univ-grenoble-alpes.fr/Constitutiones/Thessalonique.htm"
            },
            {
                title: "The Theodosian Code, Book XVI",
                url: "https://www.thelatinlibrary.com/theodosius/theod16.shtml"
            }
        ]
    },
    {
        date: "AD 381",
        title: "First Council of Constantinople",
        description:
            "Emperor Theodosius I summons bishops to Constantinople to address continuing theological controversies, particularly those concerning the divinity of the Holy Spirit. The council reaffirms the faith of Nicaea and gives a fuller expression of Christian teaching concerning the Holy Spirit. Its doctrinal statement becomes associated with the Niceno-Constantinopolitan Creed used in Christian worship.",
        source:
            "The Creed and Canons of the First Council of Constantinople; Socrates, Ecclesiastical History, Book V, chapters 8 and 10.",
        significance:
            "Further defines the Church's teaching concerning the Trinity and the divinity of the Holy Spirit. Its canons also address the organization and jurisdiction of bishops, including the precedence of the Bishop of Rome and the honorary position of the Bishop of Constantinople.",
        categories: [
            "Doctrine and councils",
            "The Trinity",
            "Church authority",
            "Episcopacy",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "First Council of Constantinople: Creed and Canons",
                url: "https://www.newadvent.org/fathers/3808.htm"
            },
            {
                title: "Council of Constantinople — Catholic Encyclopedia",
                url: "https://www.newadvent.org/cathen/04308a.htm"
            }
        ]
    },
    {
        date: "AD 382 (traditional attribution)",
        title: "Synod of Rome and the Biblical Canon",
        description:
            "A list of canonical books traditionally attributed to a regional council/synod held in Rome under Pope Damasus I identifies the books of the Old and New Testaments recognized as Scripture. The Old Testament list includes Tobit, Judith, Wisdom, Sirach, and the two books of Maccabees. The list is preserved in a document associated with the Decretum Gelasianum. The attribution of the surviving text to the Council of Rome in 382 is debated among historians.",
        source:
            "The so-called Decree of Damasus, Decretum Gelasianum, chapter 2; traditionally associated with the Synod of Rome under Pope Damasus I.",
        significance:
            "Provides important evidence for the development and recognition of the biblical canon in the Western Church. Its list substantially corresponds to the Catholic canon of Scripture, including the books later commonly called the Deuterocanonical books. The date and attribution of the surviving document require historical qualification.",
        categories: [
            "Scripture",
            "Roman primacy",
            "Church authority",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "Decretum Damasi: Traditional List of Biblical Books",
                url: "https://catecharium.com/archive/works/decretum-damasi"
            },
            {
                title: "The Decretum Gelasianum and the Damasine List — Scholarly Discussion",
                url: "https://cdn.mohrsiebeck.com/c8%2C48c381e0ef4545988cf1f12c574b8b.pdf"
            },
            {
                title: "Synod of Rome (382): Historical Overview",
                url: "https://4marksofthechurch.com/synod-of-rome-382-a-d/"
            }
        ]
    },
    {
        date: "AD 382–385",
        title: "St. Jerome and Pope Damasus: Revision of the Latin Gospels",
        description:
            "Pope Damasus commissions Jerome to revise the existing Latin translation of the Gospels by comparing it with the Greek text. Jerome undertakes the work in Rome and produces a corrected Latin version. His later biblical translation work contributes to what becomes known as the Latin Vulgate.",
        source:
            "Jerome, Letter 20 and Letter 27; Jerome's Preface to the Gospels addressed to Pope Damasus.",
        significance:
            "Documents the involvement of the Bishop of Rome in a major biblical translation project and the development of the Latin biblical tradition that would become central to Western Christianity. The later Vulgate developed beyond Jerome's initial revision of the Gospels.",
        categories: [
            "Roman primacy",
            "Scripture",
            "Church authority",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "St. Jerome, Preface to the Four Gospels, Addressed to Pope Damasus",
                url: "https://www.newadvent.org/fathers/3002.htm"
            },
            {
                title: "St. Jerome, Letters and Select Works",
                url: "https://www.ccel.org/ccel/s/schaff/npnf206/cache/npnf206.pdf"
            },
            {
                title: "Catholic Culture: St. Jerome's Prefaces",
                url: "https://www.catholicculture.org/culture/library/fathers/view.cfm?recnum=2320"
            }
        ]
    },
    {
        date: "AD 390",
        title: "St. Ambrose and Emperor Theodosius",
        description:
            "Following the massacre at Thessalonica, Ambrose, bishop of Milan, confronts Emperor Theodosius I over his responsibility for the deaths. In a letter to the emperor, Ambrose insists that he must demonstrate repentance before returning to full participation in the Church's Eucharistic worship. The episode illustrates a bishop publicly addressing the conduct of a Roman emperor.",
        source:
            "Ambrose, Letter 51, addressed to Emperor Theodosius after the events at Thessalonica.",
        significance:
            "Provides an important example of episcopal authority in relation to imperial power. Ambrose's correspondence demonstrates that Christian bishops could call even an emperor to account according to the moral and religious obligations of the Church.",
        categories: [
            "Episcopacy",
            "Church authority",
            "The Eucharist",
            "Christianity and the Roman Empire"
        ],
        sourceLinks: [
            {
                title: "Theodoret, Ecclesiastical History, Book V, Chapters 17–18",
                url: "https://www.newadvent.org/fathers/27025.htm"
            },
            {
                title: "Fordham University: St. Ambrose and Theodosius",
                url: "https://sourcebooks.fordham.edu/ancient/theodoret-ambrose1.asp"
            }
        ]
    },
    {
        date: "AD 393",
        title: "Council of Hippo and the Biblical Canon",
        description:
            "Bishops meet at Hippo Regius in North Africa for a regional council and establish a list of books recognized as canonical Scripture. The list includes the books of the Old Testament, including Tobit, Judith, Wisdom, Sirach, and First and Second Maccabees, as well as the twenty-seven books of the New Testament. The council's decision is preserved in a summary of its proceedings known as the Breviarium Hipponense.",
        source:
            "Council of Hippo (393), Canon 36, preserved in the Breviarium Hipponense; Augustine, On Christian Doctrine, Book II, chapter 8.",
        significance:
            "Provides early conciliar evidence for the recognition of the biblical books received in the Catholic tradition. The council directs that only canonical Scripture be read in church under the name of divine Scripture and establishes a list substantially corresponding to the modern Catholic biblical canon.",
        categories: [
            "Scripture",
            "Doctrine and councils",
            "Church authority",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "Breviarium Hipponense: Summary of the Council of Hippo",
                url: "https://data.mgh.de/databases/clavis/wiki/index.php?title=Breviarium_Hipponense"
            },
            {
                title: "Council of Hippo (393): Canonical Scripture List",
                url: "https://thecalvinist.net/files/Canon_Lists.pdf"
            },
            {
                title: "Councils of Hippo and Carthage: Textual History",
                url: "https://christwiki.org/sources/council-of-carthage-397/"
            }
        ]
    },
    {
        date: "AD 397",
        title: "Third Council of Carthage and the Biblical Canon",
        description:
            "Bishops of North Africa meet for a regional council at Carthage and reaffirm the biblical canon previously recognized at Hippo. Canon 47 (numbered differently in some collections) specifies that nothing besides canonical Scripture should be read in the Church under the name of divine Scripture. Its list includes Tobit, Judith, Wisdom, Sirach, and the two books of Maccabees, together with the twenty-seven books of the New Testament. The council also directs that the wider Church across the sea be consulted concerning confirmation of the canon. The African canons are subsequently reaffirmed at Carthage in AD 419.",
        source:
            "Third Council of Carthage (397), Canon 47; Code of Canons of the African Church, Canon 24 (419).",
        significance:
            "One of the clearest surviving early conciliar affirmations of the biblical canon received in the Catholic Church. It documents the recognition of the Old Testament books that would later be called Deuterocanonical, alongside the twenty-seven books of the New Testament.",
        categories: [
            "Scripture",
            "Doctrine and councils",
            "Church authority",
            "Catholic identity"
        ],
        sourceLinks: [
            {
                title: "Third Council of Carthage (397), Canon 47",
                url: "https://cristianismohistorico.org/en/source/b-cartago-397/"
            },
            {
                title: "Canons of Carthage and the Summary of Hippo",
                url: "https://christwiki.org/sources/council-of-carthage-397/"
            },
            {
                title: "Council of Carthage: Canon of Sacred Scripture",
                url: "https://fisheaters.com/srpdf/xTheSourcesOfCatholicDogma.pdf"
            }
        ]
    },
    {
        date: "AD 413–426",
        title: "St. Augustine Writes The City of God",
        description:
            "Following the sack of Rome by the Visigoths in AD 410, Augustine, bishop of Hippo, begins writing The City of God. The work responds to accusations that Christianity was responsible for Rome's troubles and develops a sweeping account of human history, contrasting the City of God with the earthly city. Augustine completes the work in AD 426.",
        source:
            "Augustine, The City of God, Books I–XXII; Augustine, Retractions, Book II, chapter 43.",
        significance:
            "One of the most influential works of early Christian theology. It presents a Christian interpretation of history, political authority, human society, and the relationship between the earthly world and the eternal kingdom of God.",
        categories: [
            "Early Christian theology",
            "Church history",
            "Christian philosophy"
        ],
        sourceLinks: [
            {
                title: "St. Augustine, The City of God (Full Text)",
                url: "https://www.newadvent.org/fathers/1201.htm"
            },
            {
                title: "St. Augustine, The City of God — University of Fribourg",
                url: "https://bkv.unifr.ch/en/works/cpl-313/versions/the-city-of-god"
            },
            {
                title: "Cambridge University Press: The City of God and Its Historical Context",
                url: "https://www.cambridge.org/core/books/cambridge-companion-to-augustines-city-of-god/book-1/D0079130E25FA18AC5FD0C118D04F0FE"
            }
        ]
    },
    {
        date: "AD 418",
        title: "Council of Carthage and Condemnation of Pelagianism",
        description:
            "More than two hundred bishops meet at Carthage in North Africa to address teachings associated with Pelagius. The council rejects propositions denying the necessity of divine grace for salvation and addresses questions concerning original sin, baptism, and the effects of Adam's sin. Pope Zosimus subsequently confirms the condemnation of Pelagian teaching.",
        source:
            "Canons of the Council of Carthage (AD 418); Augustine, On the Grace of Christ and Original Sin; Pope Zosimus, Tractoria.",
        significance:
            "An important episode in the development of Christian teaching on original sin, human freedom, and divine grace. It also illustrates the relationship between regional councils, the Bishop of Rome, and doctrinal disputes affecting the wider Church.",
        categories: [
            "Doctrine and councils",
            "Church authority",
            "Original sin",
            "Divine grace",
            "Roman primacy"
        ],
        sourceLinks: [
            {
                title: "Council of Carthage (418): Canons against Pelagianism",
                url: "https://www.studylight.org/historical-writings/early-church-fathers/additional-works/volume-1/council-of-carthage-against-pelagianism-may-1-418.html"
            },
            {
                title: "St. Augustine, On Nature and Grace",
                url: "https://www.newadvent.org/fathers/1503.htm"
            },
            {
                title: "Catholic Encyclopedia: Pelagius and Pelagianism",
                url: "https://www.newadvent.org/cathen/11604a.htm"
            }
        ]
    },
    {
        date: "AD 431",
        title: "Council of Ephesus",
        description:
            "Emperor Theodosius II summons bishops to Ephesus to address the controversy surrounding Nestorius, bishop of Constantinople, and his teaching concerning Christ and the title Theotokos (God-bearer) for the Virgin Mary. The council condemns Nestorius and affirms the unity of Christ's person. It upholds the use of Theotokos as a title for Mary because the one born of her is the incarnate Son of God.",
        source:
            "Acts of the Council of Ephesus; Cyril of Alexandria, Second Letter to Nestorius; Pope Celestine I, Letter to Nestorius.",
        significance:
            "The third ecumenical council clarifies the Church's teaching concerning the person of Christ and the relationship between his divine and human natures. It also demonstrates the involvement of the Bishop of Rome in major doctrinal controversies through correspondence and papal representatives.",
        categories: [
            "Doctrine and councils",
            "Christology",
            "Mary",
            "Roman primacy",
            "Church authority"
        ],
        sourceLinks: [
            {
                title: "Council of Ephesus (431): Acts, Letters, and Canons",
                url: "https://sourcebooks.fordham.edu/basis/ephesus.asp"
            },
            {
                title: "St. Cyril of Alexandria, Second Letter to Nestorius",
                url: "https://www.newadvent.org/fathers/3810.htm"
            },
            {
                title: "Pope Celestine I: Letter to the Council of Ephesus",
                url: "https://www.newadvent.org/fathers/3810.htm"
            }
        ]
    },
    {
        date: "AD 449",
        title: "Pope Leo I Writes the Tome to Flavian",
        description:
            "Pope Leo I writes a doctrinal letter to Flavian, bishop of Constantinople, concerning the controversy surrounding Eutyches and the nature of Christ. Known as the Tome of Leo, the letter explains that Jesus Christ is one person possessing both a complete divine nature and a complete human nature. Leo sends representatives to the council assembled at Ephesus in the same year.",
        source:
            "Leo I, Letter 28 to Flavian, commonly called the Tome; Leo I, Letters 27 and 29.",
        significance:
            "An important example of the Bishop of Rome intervening in a major theological controversy beyond his own local church. The Tome later becomes a central document at the Council of Chalcedon in AD 451.",
        categories: [
            "Roman primacy",
            "Christology",
            "Doctrine and councils",
            "Church authority"
        ],
        sourceLinks: [
            {
                title: "Pope Leo I, Letter 28 to Flavian (The Tome)",
                url: "https://www.newadvent.org/fathers/3604028.htm"
            },
            {
                title: "The Tome of Leo in the Acts of Chalcedon",
                url: "https://www.newadvent.org/fathers/3811.htm"
            },
            {
                title: "Vatican: Pope St. Leo the Great",
                url: "https://www.vatican.va/content/benedict-xvi/en/audiences/2008/documents/hf_ben-xvi_aud_20080305.html"
            }
        ]
    },
    {
        date: "AD 451",
        title: "Council of Chalcedon",
        description:
            "Emperor Marcian summons bishops to Chalcedon to address continuing disputes concerning the person of Christ. The council adopts a definition of faith declaring Jesus Christ to be one person in two natures, divine and human, without confusion, change, division, or separation. The council receives the Tome of Pope Leo I as an important witness to the apostolic faith. It also issues disciplinary canons concerning Church organization and episcopal jurisdiction.",
        source:
            "Acts of the Council of Chalcedon, especially Session II and Session V; Leo I, Letter 28 to Flavian; Definition of Faith of Chalcedon; Canon 28.",
        significance:
            "The fourth ecumenical council establishes a defining statement of Christian Christology. Its reception of Leo's Tome provides important evidence concerning the doctrinal influence of the Bishop of Rome. Canon 28, which elevates Constantinople's jurisdictional standing, is rejected by Pope Leo, maintaining the precedent of Papal authority over the universal Church.",
        categories: [
            "Doctrine and councils",
            "Christology",
            "Roman primacy",
            "Church authority",
            "Episcopacy"
        ],
        sourceLinks: [
            {
                title: "Council of Chalcedon (451): Acts, Definition of Faith, and Canons",
                url: "https://sourcebooks.fordham.edu/basis/chalcedon.asp"
            },
            {
                title: "The Definition of Faith of Chalcedon",
                url: "https://www.newadvent.org/fathers/3811.htm"
            },
            {
                title: "Canon 28 of Chalcedon",
                url: "https://www.newadvent.org/fathers/3811.htm"
            },
            {
                title: "Catholic Encyclopedia: Council of Chalcedon",
                url: "https://www.newadvent.org/cathen/03555a.htm"
            }
        ]
    },
    {
        date: "AD 476",
        title: "Fall of the Western Roman Empire",
        description:
            "Odoacer, a Germanic military leader, deposes Romulus Augustulus, the last emperor to rule the Western Roman Empire from Italy. Odoacer assumes authority in Italy, while the Eastern Roman Empire, governed from Constantinople, continues to exist. Roman political authority in the West has already fragmented considerably before this event.",
        source:
            "Marcellinus Comes, Chronicle, entry for AD 476; Jordanes, Getica, chapter 46.",
        significance:
            "Marks the conventional date for the end of the Western Roman Empire. The Church continues to operate throughout the former western provinces, with bishops and ecclesiastical institutions increasingly important in the changing political landscape.",
        categories: [
            "Church history",
            "Christianity and the Roman Empire",
            "Historical context"
        ],
        sourceLinks: [
            {
                title: "Anonymous Valesianus: Deposition of Romulus Augustulus",
                url: "https://www.historyskills.com/finding-sources/ancient-history/fall-of-rome-sources/"
            },
            {
                title: "Marcellinus Comes, Chronicle: AD 476",
                url: "https://publications.dainst.org/journals/chiron/article/download/1273/5622"
            }
        ]
    },
];

const timelineContainer =
    document.getElementById("timelineEvents");

events.forEach(function(event, index) {
    const eventCard = document.createElement("article");

    eventCard.className = "event-card";

    eventCard.innerHTML = `
        <button class="event-button" type="button"
            aria-expanded="false">
            <span class="event-date">${event.date}</span>
            <span class="event-title">${event.title}</span>
            <span class="event-toggle">+</span>
        </button>

        <div class="event-details" hidden>
            <p>${event.description}</p>

            <h4>Primary historical source</h4>
            <p>${event.source}</p>

            ${
                event.sourceLinks && event.sourceLinks.length > 0
                    ? `
                        <ul class="source-links">
                            ${event.sourceLinks.map(link => `
                                <li>
                                    <a href="${link.url}"
                                       target="_blank"
                                       rel="noopener noreferrer">
                                        ${link.title}
                                    </a>
                                </li>
                            `).join("")}
                        </ul>
                    `
                    : ""
            }

            <h4>Historical significance</h4>
            <p>${event.significance}</p>

            <h4>Categories</h4>
            <p>${event.categories.join(" · ")}</p>
        </div>
    `;

    const button = eventCard.querySelector(".event-button");
    const details = eventCard.querySelector(".event-details");
    const toggle = eventCard.querySelector(".event-toggle");

    button.addEventListener("click", function() {
        const isExpanded =
            button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!isExpanded));
        details.hidden = isExpanded;
        toggle.textContent = isExpanded ? "+" : "−";
    });

    timelineContainer.appendChild(eventCard);
});
