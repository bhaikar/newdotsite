'use client';
import React from 'react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Card from '@/components/otcard';

// Add this team data at the top of your component
const Convener = [
  {
    name: "Mr. Keerthi Kumar H M",
    description: " Assistant Professor, Dept. of CSE",
    imageSrc: "/images/OTImages/keerthi.jpeg",
    imageAlt: "Mr. Keerthi Kumar H M"
  },
  {
    name: "Mr. Hemanth T S",
    description: " Assistant Professor, Dept. of CSE",
    imageSrc: "/images/OTImages/Hemanth.jpg",
    imageAlt: "Mr. Hemanth T S"
  }
];
const fourthYear = [
  {
    name: "Tilak Shetty",
    description: "President",
    imageSrc: "/images/OTImages/tilak.jpg",
    imageAlt: "tilak"
  },
  {
    name: "Yashika D", 
    description: "Vice President",
    imageSrc: "/images/OTImages/Yash.png",
    imageAlt: "yashika"
  },
  {
    name: "Namrath",
    description: "Digital Head &                  Media Director",
    imageSrc: "/images/OTImages/namrath.png", 
    imageAlt: "namrath"
  },
  {
    name: "Nithin H C",
    description: "General Secretary",
    imageSrc: "/images/OTImages/Nithin.png",
    imageAlt: "nithin"
  },
  {
    name: "Prasad Malegaon",
    description: "General Secretary",
    imageSrc: "/images/OTImages/PP.png",
    imageAlt: "prasad"
  },
  {
    name: "Anuj",
    description: "Technical Director",
    imageSrc: "/images/OTImages/Anuj.png",
    imageAlt: "anuj"
  },
  {
    name: "Prathyusha v Kumar",
    description: "Head of Internal Affairs",
    imageSrc: "/images/OTImages/prathyusha.jpeg",
    imageAlt: "prathyusha"
  },
  {
    name: "Mariam Noorani",
    description: "Editorial Head",
    imageSrc: "/images/OTImages/Mariam.png",
    imageAlt: "mariam"
  }
];

const thirdYear  = [
    
    {
      name: "DHEERAJ KUMAR BHAIKAR",
      description: "Student Member",
        imageSrc: "/images/OTImages/dheeraj.png",
        imageAlt: "DHEERAJ KUMAR BHAIKAR"
        },
    {
      name: "G Eramma",
      description: "Student Member",
        imageSrc: "/images/OTImages/Eramma.jpg",
        imageAlt: "eramma"
        },
    {
      name: "Punyashree",
      description: "Student Member",
        imageSrc: "/images/OTImages/Punya.jpg",
        imageAlt: "Punyashree"
        },
    {
      name: "Shasank",
      description: "Student Member",
        imageSrc: "/images/OTImages/Shashank.jpg",
        imageAlt: "Shasank"
        },
   
    ];

const secondYear= [
    {
      name: "Akshay K S",
      description: "Student Member",
        imageSrc: "/images/OTImages/Akshay.jpg",
        imageAlt: "Akshay"
        },
    {
      name: "Huthrika M",
      description: "Student Member",
        imageSrc: "/images/OTImages/Huthrika.jpg",
        imageAlt: "Huthrika"
        },
    {
      name: "Kishor E",
      description: "Treasurer",
        imageSrc: "/images/OTImages/Kishor.jpeg",
        imageAlt: "Kishor"
        },

          {
        name: "J S Nidhish ",
        description: "Student Member",
          imageSrc: "/images/OTImages/Nidesh.jpg",
          imageAlt: "Nidhish"
          },
    {
      name: "Parinith G",
      description: "Student Member",
        imageSrc: "/images/OTImages/Parinith.jpg",
        imageAlt: "Parinith"
    },
    {
      name: "Purvika",
      description: "Student Member",
      imageSrc: "/images/OTImages/Purvika.jpg",
      imageAlt: "Purvika"
    },
    {
      name: "Prajwal",
      description: "Student Member",
      imageSrc: "/images/OTImages/Prajwal.jpg",
      imageAlt: "Prajwal"
    },
    {
      name: "Vismitha",
      description: "Student Member",
      imageSrc: "/images/OTImages/Vismitha.jpg",
      imageAlt: "Vismitha",
      imageClassName: "object-[50%_40%] origin-[97%_19%] scale-[1.65] group-hover:scale-[1.8]"
    }
];

const firstYear = [
  {
    name: "Rahul Devareddi",
    description: "Student Member",
    imageSrc: "/images/OTImages/Rahul.jpg",
    imageAlt: "Rahul Devareddi",
    imageClassName: "object-top origin-[50%_12%] scale-150 group-hover:scale-[1.65]"
  },
  {
    name: "Kashi",
    description: "Student Member",
    imageSrc: "/images/OTImages/Kashi.jpg",
    imageAlt: "Kashi",
    imageClassName: "object-top origin-[20%_40%] scale-125 group-hover:scale-[1.375]"
  },
  {
    name: "Rashmitha R",
    description: "Student Member",
    imageSrc: "/images/OTImages/Rashmita.jpg",
    imageAlt: "Rashmitha R",
    imageClassName: "origin-[50%_60%] scale-150 group-hover:scale-[1.65]"
  },
  {
    name: "Dhanush",
    description: "Student Member",
    imageSrc: "/images/OTImages/Dhanush.jpg",
    imageAlt: "Dhanush",
    imageClassName: "object-top origin-[18%_55%] scale-125 group-hover:scale-[1.375]"
  },
  {
    name: "Chirag",
    description: "Student Member",
    imageSrc: "/images/OTImages/Chirag.jpg",
    imageAlt: "Chirag",
    imageClassName: "origin-[44%_64%] scale-150 group-hover:scale-[1.65]"
  },
  {
    name: "Harshith",
    description: "Student Member",
    imageSrc: "/images/OTImages/Harshith.jpg",
    imageAlt: "Harshith",
    imageClassName: "origin-[55%_28%] scale-[1.75] group-hover:scale-[1.925]"
  },
  {
    name: "Monisha M",
    description: "Student Member",
    imageSrc: "/images/OTImages/Monisha.jpg",
    imageAlt: "Monisha M",
    imageClassName: "origin-top scale-[2.4] group-hover:scale-[2.55]"
  },
  {
    name: "Varsha HG",
    description: "Student Member",
    imageSrc: "/images/OTImages/Varsha.jpg",
    imageAlt: "Varsha HG",
    imageClassName: "object-top group-hover:scale-105"
  },
  {
    name: "Sahana Y S",
    description: "Student Member",
    imageSrc: "/images/OTImages/Sahana.jpg",
    imageAlt: "Sahana Y S",
    imageClassName: "object-top origin-[9%_24%] scale-[1.75] group-hover:scale-[1.9]"
  },
  {
    name: "Adithya.B.E",
    description: "Student Member",
    imageSrc: "/images/OTImages/Adithya-B-E.jpg",
    imageAlt: "Adithya.B.E",
    imageClassName: "object-top origin-[45%_12%] scale-150 group-hover:scale-[1.65]"
  },
  {
    name: "Preetham N",
    description: "Student Member",
    imageSrc: "/images/OTImages/Preetham.jpg",
    imageAlt: "Preetham N",
    imageClassName: "origin-[48%_32%] scale-[2.2] group-hover:scale-[2.4]"
  },
  {
    name: "Nisarga M",
    description: "Student Member",
    imageSrc: "/images/OTImages/Nisarga.jpg",
    imageAlt: "Nisarga M",
    imageClassName: "origin-[41%_14%] scale-[2.25] group-hover:scale-[2.4]"
  },
  {
    name: "Shashank",
    description: "Student Member",
    imageSrc: "/images/OTImages/Shashank-1st-year.jpg",
    imageAlt: "Shashank",
    imageClassName: "origin-[65%_20%] scale-150 group-hover:scale-[1.65]"
  },
  { name: "K.S.BHAGAVAN", description: "Student Member" }
];

const OurTeam = () => {
    return (
        <div className="main-w-full min-h-screen bg-slate-900">
            <Navbar />
            <div className="w-full min-h-screen flex flex-col items-center pt-20 pb-10">
                <h1 className="text-4xl font-bold text-white mb-10">Convener</h1>
                <div className="grid grid-cols-2 gap-15  mb-12">
                    {Convener.map((member, index) => (
                        <Card
                            key={index}
                            name={member.name}
                            description={member.description}
                            imageSrc={member.imageSrc}
                            imageAlt={member.imageAlt}
                        />
                    ))}
                </div>
                
                {/* Replace your 8 identical cards with this: */}
                <h2 className="text-2xl font-semibold text-white mb-6">4th Years</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-15 md:gap-6 lg:gap-15">
                    {fourthYear.map((member, index) => (
                        <Card 
                            key={index}
                            name={member.name}
                            description={member.description}
                            imageSrc={member.imageSrc}
                            imageAlt={member.imageAlt}
                        />
                    ))}
                </div>
                    <h2 className='text-2x1 font-semibold text-[35px] text-white py-10 mb-6'>3rd Years</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-15 md:gap-6 lg:gap-15">
                        {thirdYear.map((member, index) => (
                            <Card 
                                key={index}
                                name={member.name}
                                description={member.description}
                                imageSrc={member.imageSrc}
                                imageAlt={member.imageAlt}
                            />
                        ))}
                    </div>
                    <h2 className='test-2x1 font-semibold text-[35px] text-white py-10 mb-6'>2nd Years</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-15 md:gap-6 lg:gap-15">
                        {secondYear.map((member) => (
                            <Card key={member.name} {...member} />
                        ))}
                    </div>
                <section aria-labelledby="first-year-heading" className="text-center">
                    <h2 id="first-year-heading" className="font-semibold text-[35px] text-white py-10 mb-6">
                        1st Years
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-15 md:gap-6 lg:gap-15">
                        {firstYear.map((member) => (
                            <Card key={member.name} {...member} />
                        ))}
                    </div>
                </section>
            </div>
            <Footer />
        </div>
    );
}

export default OurTeam;
