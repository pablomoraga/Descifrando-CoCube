from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

input("Retorn per començar")
inici = time.time()
input("Retorn quan creguis que han passat 5 segons")
errada = abs(time.time() - inici - 5)
robot.pantalla(BLAU)
robot.text(f"{errada:.2f} s")
