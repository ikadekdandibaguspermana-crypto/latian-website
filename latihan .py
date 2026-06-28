import random
import time


nama = input("Masukkan nama Anda: ")
jawab = input("apakah anda ingin memainkan game matematika (ya/tidak): ")
if jawab.lower() == "ya":
    print("Mari bermain!")

    print("jawab soal dalam 5 detik")

    for i in range(6):
        print(i)
        time.sleep(1)

    print("ayo mulai game nya")

    
   


else:
    print("Baik, sampai lain kali.")

