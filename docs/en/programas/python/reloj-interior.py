from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

input("Enter to start")
start = time.time()
input("Enter when you think 5 seconds have passed")
miss = abs(time.time() - start - 5)
robot.screen(BLUE)
robot.text(f"{miss:.2f} s")
